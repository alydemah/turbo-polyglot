import { Injectable } from "@nestjs/common";
import type { ApiResponse } from "@repo/common-ts";

@Injectable()
export class AppService {
  getHello(): ApiResponse<{ message: string }> {
    return {
      success: true,
      data: {
        message: "Hello from NestJS Turborepo!",
      },
    };
  }
}
