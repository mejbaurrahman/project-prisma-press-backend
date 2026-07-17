import httpStatus from "http-status";

import { Router } from "express";
import { userController } from "./user.controller";
import { Role } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";
const router = Router();

router.post("/register", userController.registerUser);
router.get(
  "/me",
  auth(Role.ADMIN, Role.USER, Role.USER),
  //   (req: Request, res: Response, next: NextFunction) => {
  //     const { accessToken } = req.cookies;
  //     const verifiedToken = jwtUtils.verifyToken(accessToken, config.jwt_secret);
  //     // if (typeof verifiedToken == "string") {
  //     //   throw new Error(verifiedToken);
  //     // }
  //     if (verifiedToken.success == false) {
  //       throw new Error(verifiedToken.error);
  //     }
  //     const { email, name, id, role } = verifiedToken.data as JwtPayload;
  //     const requiredRoles = [Role.ADMIN, Role.USER, Role.AUTHOR];

  //     if (!requiredRoles.includes(role)) {
  //       return res.status(403).json({
  //         success: false,
  //         statusCode: httpStatus.FORBIDDEN,
  //         message: "Forbidden, You don't have permission to access",
  //       });
  //     }

  //     req.user = {
  //       email,
  //       name,
  //       id,
  //       role,
  //     };
  //     next();
  //   },
  userController.getMyProfile,
);

router.put(
  "/my-profile",
  auth(Role.USER, Role.ADMIN, Role.AUTHOR),
  userController.updateMyProfile,
);

export const UserRoutes = router;
