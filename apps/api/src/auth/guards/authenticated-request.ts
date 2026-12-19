import type { PublicUser } from '../../users/users.service';

export interface AuthenticatedRequest {
  headers: { authorization?: string };
  user?: PublicUser;
}
