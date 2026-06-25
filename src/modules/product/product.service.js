import mongoose from "mongoose";
import Product from "./product.model.js";
import ApiError from "../../common/utils/api-error.js";

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

const parseLimit = (limit = DEFAULT_LIMIT) => {
  const parsedLimit = Number(limit);

  if (!Number.isInteger(parsedLimit) || parsedLimit < 1) {
    throw ApiError.badRequest("Limit must be a positive number");
  }

  return Math.min(parsedLimit, MAX_LIMIT);
};

const parseSnapshot = (snapshot) => {
  const snapshotDate = snapshot ? new Date(snapshot) : new Date();

  if (Number.isNaN(snapshotDate.getTime())) {
    throw ApiError.badRequest("Snapshot must be a valid date");
  }

  return snapshotDate;
};

const decodeCursor = (cursor) => {
  if (!cursor) {
    return null;
  }

  try {
    const decodedCursor = JSON.parse( Buffer.from(cursor, "base64").toString("utf-8") );

    if (
      !decodedCursor.createdAt ||
      !decodedCursor.id ||
      Number.isNaN(new Date(decodedCursor.createdAt).getTime()) ||
      !mongoose.Types.ObjectId.isValid(decodedCursor.id)
    ) {
      throw new Error("Invalid cursor payload");
    }

    return decodedCursor;
  } catch {
    throw ApiError.badRequest("Cursor is invalid");
  }
};

const encodeCursor = (product) =>
  Buffer.from(
    JSON.stringify({
      createdAt: product.createdAt,
      id: product._id,
    }),
  ).toString("base64");

const buildProductsQuery = ({ category, snapshotDate, decodedCursor }) => {
  const query = {
    createdAt: { $lte: snapshotDate },
  };

  if (category) {
    query.category = category;
  }

  if (decodedCursor) {
    query.$or = [
      { createdAt: { $lt: new Date(decodedCursor.createdAt) } },
      {
        createdAt: new Date(decodedCursor.createdAt),
        _id: { $lt: new mongoose.Types.ObjectId(decodedCursor.id) },
      },
    ];
  }

  return query;
};

const buildPagination = ({ products, limit, snapshotDate }) => {
  const hasNextPage = products.length > limit;
  const items = hasNextPage ? products.slice(0, limit) : products;
  const lastProduct = items[items.length - 1];

  return {
    items,
    pagination: {
      limit,
      hasNextPage,
      nextCursor: hasNextPage ? encodeCursor(lastProduct) : null,
      snapshot: snapshotDate.toISOString(),
    },
  };
};

export const getProductsService = async ({ category, limit = DEFAULT_LIMIT, cursor, snapshot }) => {
  const safeLimit = parseLimit(limit);
  const snapshotDate = parseSnapshot(snapshot);
  const decodedCursor = decodeCursor(cursor);
  const query = buildProductsQuery({ category, snapshotDate, decodedCursor });

  const products = await Product.find(query)
    .sort({ createdAt: -1, _id: -1 })
    .limit(safeLimit + 1)
    .lean();

  return buildPagination({ products, limit: safeLimit, snapshotDate });
};

export default getProductsService;
