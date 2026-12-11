import 'server-only';
import { model, models, Schema, type HydratedDocument, type Model } from 'mongoose';

export interface User {
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<User>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

export type UserDocument = HydratedDocument<User>;
export type UserModel = Model<User>;

export const User: UserModel =
  (models.User as UserModel | undefined) ?? model<User>('User', userSchema);
