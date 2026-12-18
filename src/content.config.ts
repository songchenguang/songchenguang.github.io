import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['小游戏', '小工具', '实验', '开源']),
    tags: z.array(z.string()).default([]),
    playUrl: z.string().optional(),
    repoUrl: z.string().optional(),
    embed: z.boolean().default(true),
    aspect: z.enum(['16/10', '16/9', '4/3', 'tall']).default('16/10'),
    accent: z.enum(['indigo', 'cyan', 'emerald', 'amber', 'rose', 'violet']).default('indigo'),
    icon: z.string().default('✦'),
    featured: z.boolean().default(false),
    status: z.enum(['在线可玩', '持续迭代', '实验原型', '已完成']).default('在线可玩'),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string().default('技术文档'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { works, notes };
