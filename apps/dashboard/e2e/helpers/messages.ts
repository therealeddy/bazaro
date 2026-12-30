import sessionsApi from '../../../api/src/modules/sessions/messages/pt-BR.json' with { type: 'json' };
import globalMessages from '../../src/i18n/messages/pt-BR.json' with { type: 'json' };
import dashboard from '../../src/pages/Dashboard/messages/pt-BR.json' with { type: 'json' };
import login from '../../src/pages/Login/messages/pt-BR.json' with { type: 'json' };
import register from '../../src/pages/Register/messages/pt-BR.json' with { type: 'json' };

export const messages = { dashboard, login, oauth: globalMessages.oauth, register, sessionsApi };
