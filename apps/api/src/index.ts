import { APP_NAME } from '@bazaro/shared';

import { app } from './app';
import { env } from './config';

app.listen(env.PORT, () => {
  console.log(`${APP_NAME} API running on http://localhost:${env.PORT}`);
});
