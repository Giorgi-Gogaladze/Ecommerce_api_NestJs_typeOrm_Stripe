import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { User } from "../../modules/user/user.entity";

export const GetUser = createParamDecorator(
    (data: never,  ctx: ExecutionContext): User => {
        const req = ctx.switchToHttp().getRequest();
        return req.user
    }
)