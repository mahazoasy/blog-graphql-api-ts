import jwt from 'jsonwebtoken';

const SECRET = 'mySuperSecretKey';

export interface JwtPayload {
  id: string;
  email: string;
}

export const generateToken = (user: { id: string; email: string }): string => {
  return jwt.sign({ id: user.id, email: user.email }, SECRET, { expiresIn: '2h' });
};

export const verifyToken = (token: string): JwtPayload | null => {
  try {
    return jwt.verify(token, SECRET) as JwtPayload;
  } catch {
    return null;
  }
};