import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { UserRole } from "../enums/enums";

@Injectable()
export class RolesGuard implements CanActivate{
    constructor(private reflector: Reflector){}

    canActivate(context: ExecutionContext): boolean {
        const requiredRoles = this.reflector.getAllAndOverride<[UserRole[]]>('roles', [
            context.getHandler(),
            context.getClass()
        ]);

        if(!requiredRoles){
            return true
        }

        const {user} = context.switchToHttp().getRequest();
        const hasPermission = requiredRoles.some((role) => user.role === role);

        if (!hasPermission) {
      throw new ForbiddenException('You do not have permission to modify/delete/create categories');
    }
    return true;
    }
}