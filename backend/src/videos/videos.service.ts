import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

import { calcularHype } from './utils/hype.util';
import { getTiempoRelativo } from './utils/date.util';

@Injectable()
export class VideosService {
  // Ruta al archivo JSON con datos de YouTube
  private readonly dataPath = path.join(
    __dirname,
    '..',
    '..',
    'data',
    'mock-youtube-api.json',
  );

  // Transforma los datos crudos a formato limpio
  getVideos() {
    const Data = this.readJson();

    const transformed = Data.map((video: any) => {
      // Extrae estadísticas
      const likes = Number(video.statistics?.likeCount || 0);
      const comments = video.statistics?.commentCount;
      // Si comments no existe, guarda null (para hype = 0)
      const commentsValue = comments !== undefined ? Number(comments) : null;
      const views = Number(video.statistics?.viewCount || 1);

      const title = video.snippet?.title;

      return {
        title,
        author: video.snippet?.channelTitle,
        thumbnail: video.snippet?.thumbnails?.high?.url,
        publishedAt: getTiempoRelativo(video.snippet?.publishedAt),
        hype: calcularHype(likes, commentsValue, views, title),
      };
    });

    // Ordena por hype descendente (mayor primero)
    return transformed.sort((a, b) => b.hype - a.hype);
  }

  // Lee y parsea el archivo JSON
  private readJson() {
    const file = fs.readFileSync(this.dataPath, 'utf-8');
    const json = JSON.parse(file);
    return json.items || json;
  }
}
