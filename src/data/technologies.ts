import type { SimpleIcon } from "simple-icons"
import {
  siCloudflare,
  siCursor,
  siN8n,
  siPostgresql,
  siReact,
  siSupabase,
  siVercel,
} from "simple-icons"

export type Technology = {
  name: string
  icon: SimpleIcon
}

export const technologies: Technology[] = [
  { name: "Cursor", icon: siCursor },
  { name: "Supabase", icon: siSupabase },
  { name: "Cloudflare", icon: siCloudflare },
  { name: "Vercel", icon: siVercel },
  { name: "React", icon: siReact },
  { name: "Postgres", icon: siPostgresql },
  { name: "n8n", icon: siN8n },
]
