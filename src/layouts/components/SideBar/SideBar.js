import classNames from 'classnames/bind';
import styles from './SideBar.module.scss';
import Menu, {MenuItem} from './Menu';
import config from '~/config'; 
import { HomeIcon, HomeActiveIcon, UserGroupIcon, UserGroupActiveIcon, ExploreIcon, ExploreActiveIcon, 
    NotificationIcon, NotificationActiveIcon, MessageIcon, MessageActiveIcon, LiveIcon, LiveActiveIcon
 } from '~/components/Icons'; 
import SuggestedAccounts from '../SuggestedAccounts';

const cx = classNames.bind(styles);

function SideBar() {
    return (
    <aside className={cx('wrapper')}>
        <Menu>
            <MenuItem title="For You" to={config.routes.home} icon={<HomeIcon />} activeIcon = {<HomeActiveIcon />} />
            <MenuItem title="Explore" to={config.routes.explore} icon={<ExploreIcon />} activeIcon = {<ExploreActiveIcon />} />
            <MenuItem title="Following" to={config.routes.following} icon={<UserGroupIcon />} activeIcon = {<UserGroupActiveIcon />} />
            <MenuItem title="Notifications" to={config.routes.notification} icon={<NotificationIcon />} activeIcon = {<NotificationActiveIcon />} />
            <MenuItem title="Messages" to={config.routes.messages} icon={<MessageIcon />} activeIcon = {<MessageActiveIcon />} />
            <MenuItem title="LIVE" to={config.routes.live} icon={<LiveIcon />} activeIcon = {<LiveActiveIcon />} />
            <MenuItem title="Profile" to={config.routes.profile} icon={<UserGroupIcon />} activeIcon = {<UserGroupActiveIcon />} />
        </Menu>

        <SuggestedAccounts label= 'Suggested Account' />
    </aside>
    );
}

export default SideBar;
