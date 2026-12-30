import sessionsApi from '../../../api/src/modules/sessions/messages/pt-BR.json' with { type: 'json' };
import globalMessages from '../../src/i18n/messages/pt-BR.json' with { type: 'json' };
import loggedLayout from '../../src/layouts/LoggedLayout/messages/pt-BR.json' with { type: 'json' };
import login from '../../src/pages/Login/messages/pt-BR.json' with { type: 'json' };
import register from '../../src/pages/Register/messages/pt-BR.json' with { type: 'json' };

export const messages = { loggedLayout, login, oauth: globalMessages.oauth, register, sessionsApi };
