import * as productService from "./product.service.js";
import ApiResponse from "../../common/utils/api-response.js";

export const getProducts = async (req, res, next) => {
  try {
    const result = await productService.getProductsService(req.query);
    ApiResponse.ok(res, "Products fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

export default getProducts;
