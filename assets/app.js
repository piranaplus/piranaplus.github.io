/* بيرانا بلس — app entry */
import { boot, route, go } from './core.js';
import { loadPrices, loadConfig } from './db.js';
import { home, loginView, signupView, requestView, requestDone, trackView, ordersView, shopView, productView, orderDone, accountView, workerProfileView, workersView, serviceView, joinView } from './views.js';
import { workView, idView, sellView, adminView } from './views-dash.js';

route('/', home);
route('/login', loginView);
route('/signup', signupView);
route('/service/:code', serviceView);
route('/join', joinView);
route('/request/:code', requestView);
route('/request-done/:code', requestDone);
route('/track/:code', trackView);
route('/orders', ordersView);
route('/shop', shopView);
route('/product/:id', productView);
route('/order-done/:code', orderDone);
route('/account', accountView);
route('/worker/:id', workerProfileView);
route('/workers', workersView);
route('/work', workView);
route('/work/id', idView);
route('/sell', sellView);
route('/admin', adminView);
route('/admin/:tab', adminView);

/* Prices come from the database; boot within 2.5s even if that call hangs. */
Promise.race([Promise.all([loadPrices(), loadConfig()]), new Promise((r) => setTimeout(r, 2500))]).finally(() => boot());
