import { Container, getContainer } from '@cloudflare/containers';

const KEYS = ['YEMOT_TOKEN', 'GROQ_API_KEY', 'GEMINI_API_KEY', 'ADMIN_PHONE', 'ADMIN_PIN',
  'QUOTA', 'SETUP', 'PUBLIC_URL', 'YEMOT_SERVER', 'AUDIO_FOLDER',
  'GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'GOOGLE_REFRESH_TOKEN', 'TELEGRAM_BOT_TOKEN', 'TELEGRAM_CHAT_ID', 'GOOGLE_SEARCH'];

export class BotContainer extends Container {
  defaultPort = 3000;
  sleepAfter = '30m';

  constructor(ctx, env) {
    super(ctx, env);
    this.envVars = Object.fromEntries(KEYS.filter(k => env[k]).map(k => [k, env[k]]));
  }
}

export default {
  // מופע אחד בלבד: מצב השיחה נשמר בזיכרון השרת
  fetch: (request, env) => getContainer(env.BOT, 'main').fetch(request),
};