import Echo from "laravel-echo";
import Pusher from "pusher-js";
import env from "../common/env";

declare global {
  interface Window {
    Pusher: typeof Pusher;
  }
}

window.Pusher = Pusher;

const echo = new Echo({
  broadcaster: "reverb",
  key: env.REVERB.APP_KEY,
  wsHost: env.REVERB.HOST,
  wsPort: env.REVERB.PORT,
  wssPort: env.REVERB.PORT,
  forceTLS: env.REVERB.FORCE_TLS,
  enabledTransports: ["ws"],
});

export default echo;