import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder';

/**
 * @description Supabase 클라이언트 초기화. 
 * NEXT_PUBLIC_SUPABASE_URL 및 NEXT_PUBLIC_SUPABASE_ANON_KEY 환경 변수가 필요합니다.
 * 빌드 시 환경 변수가 없을 경우를 대비하여 플레이스홀더를 사용합니다.
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
