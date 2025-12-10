import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

export const register = async (req, res, next) => {
  try {
    const { email, fullName, password } = req.validatedData;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email đã tồn tại trong hệ thống'
      });
    }

    // Hash password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Get reader role
    const readerRole = await prisma.role.findUnique({
      where: { code: 'reader' }
    });

    if (!readerRole) {
      return res.status(500).json({
        success: false,
        message: 'Hệ thống chưa được cấu hình đúng. Vui lòng liên hệ quản trị viên.'
      });
    }

    // Create user with transaction
    const result = await prisma.$transaction(async (tx) => {
      // Create user
      const user = await tx.user.create({
        data: {
          email,
          passwordHash,
          fullName,
          status: 'active' // According to PRD, new users are created with "active" status
        }
      });

      // Assign reader role
      await tx.userRole.create({
        data: {
          userId: user.id,
          roleId: readerRole.id
        }
      });

      return user;
    });

    // Return success response (without password hash)
    res.status(201).json({
      success: true,
      message: 'Đăng ký thành công',
      data: {
        id: result.id,
        email: result.email,
        fullName: result.fullName,
        status: result.status,
        joinedAt: result.joinedAt
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    next(error);
  }
};

