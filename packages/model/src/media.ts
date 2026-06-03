/** Загруженный медиа-файл (изображение). Возвращается backend после аплоада. */
export type MediaAsset = {
  /** Имя файла в хранилище (с расширением). */
  filename: string;
  /** Публичный URL для отображения (абсолютный). */
  url: string;
  /** MIME-тип, напр. `image/png`. */
  mimeType: string;
  /** Размер в байтах. */
  size: number;
};
