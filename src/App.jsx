import TextBooksPage from './pages/TextBooksPage';
import StationeryPage from './pages/StationeryPage';

import { Router, Switch, Route } from 'react-router-dom';

<Router>
    <Switch>
        <Route path="/textbooks" component={TextBooksPage} />
        <Route path="/stationery" component={StationeryPage} />
        {/* Add other category routes similarly */}
    </Switch>
</Router>