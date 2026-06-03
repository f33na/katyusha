import { existsSync, mkdirSync, renameSync } from 'fs';
import { extname, join, resolve } from 'path';
import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { MediaAsset } from '@katyusha/model';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

const UPLOAD_DIR = resolve(process.env.UPLOAD_DIR ?? 'uploads');
const MEDIA_PUBLIC_URL = (
  process.env.MEDIA_PUBLIC_URL ?? 'http://localhost:3000'
).replace(/\/+$/, '');
const MAX_SIZE = 8 * 1024 * 1024; // 8 MB

// Каталог хранилища создаём заранее — multer (dest) сам его не создаёт.
if (!existsSync(UPLOAD_DIR)) mkdirSync(UPLOAD_DIR, { recursive: true });

// Расширение по MIME — чтобы статика отдавалась с верным content-type.
const EXT_BY_MIME: Record<string, string> = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/avif': '.avif',
  'image/svg+xml': '.svg',
};

/** Поля multer-файла, которые мы используем (без зависимости от @types/multer). */
interface UploadedFileShape {
  originalname: string;
  mimetype: string;
  size: number;
  destination: string;
  filename: string;
  path: string;
}

@UseGuards(JwtAuthGuard)
@Controller('media')
export class MediaController {
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      dest: UPLOAD_DIR,
      limits: { fileSize: MAX_SIZE },
      fileFilter: (_req, file, cb) => {
        if (!file.mimetype.startsWith('image/')) {
          cb(new BadRequestException('Допустимы только изображения'), false);
          return;
        }
        cb(null, true);
      },
    }),
  )
  upload(@UploadedFile() file?: UploadedFileShape): MediaAsset {
    if (!file) throw new BadRequestException('Файл не передан');

    // multer с `dest` пишет файл со случайным именем без расширения — добавляем.
    const ext = EXT_BY_MIME[file.mimetype] || extname(file.originalname);
    const filename = `${file.filename}${ext}`;
    renameSync(file.path, join(file.destination, filename));

    return {
      filename,
      url: `${MEDIA_PUBLIC_URL}/uploads/${filename}`,
      mimeType: file.mimetype,
      size: file.size,
    };
  }
}
