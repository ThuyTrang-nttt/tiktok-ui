
import classNames from 'classnames/bind';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
    faCoins, 
    faEarthAsia, 
    faEllipsisVertical, 
    faGear, 
    faKeyboard, 
    faSignIn, 
    faSignOut, 
    faCircleQuestion,
    faUser } from '@fortawesome/free-solid-svg-icons';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css'; // optional
import { Link } from 'react-router-dom';

import config from '~/config';
import Button from '~/components/Button';
import styles from './Header.module.scss';
import images from '~/assets/images';
import Menu from '~/components/Popper/Menu';
import { UploadIcon } from '~/components/Icons';
import Image from '~/components/Image';
import Search from '../Search';

const cx = classNames.bind(styles);
const MENU_ITEMS = [
    {
        icon: <FontAwesomeIcon icon={faEarthAsia}/>,
        title: 'English',
        children: {
            title: 'Language',
            data: [
                {
                    type: 'language',
                    code: 'en',
                    title: 'English'
                },
                {
                    type: 'language',
                    code: 'vi',
                    title: 'Tiếng Việt'
                },
                {
                    type: 'language',
                    code: 'fi',
                    title: 'Suomi', // Finland
                },
                {
                    code: 'no',
                    title: 'Norsk', // Norway
                },
                {
                    code: 'se',
                    title: 'Svenska', // Sweden
                },
                {
                    code: 'dk',
                    title: 'Dansk', // Denmark
                },
                {
                    code: 'ch',
                    title: 'Schweizerdeutsch', // Switzerland (Swiss German)
                },
                {
                    code: 'nl',
                    title: 'Nederlands', // Netherlands
                },
            ]
        }
    },
    {
        icon: <FontAwesomeIcon icon={faCircleQuestion}/>,
        title: 'Feedback and help',
        to: '/feedback',
    },
    {
        icon: <FontAwesomeIcon icon={faKeyboard}/>,
        title: 'Keyboard shortcuts',
    }
];

function Header() {
    
    const currentUser = true;
    //handle logic
    const handleMenuChange = (menuItem) => {
        switch(menuItem.type) {
            case 'language':
                //handle change language
                console.log(menuItem);
                break;
            default:
        }
    }

    const userMenu = [
        {
        icon: <FontAwesomeIcon icon={faUser}/>,
        title: 'View profile ',
        to: '/@trangg',
        },
        {
        icon: <FontAwesomeIcon icon={faCoins}/>,
        title: 'Get coins ',
        to: '/coins',
        },
        {
        icon: <FontAwesomeIcon icon={faGear}/>,
        title: 'Settings ',
        to: '/settings',
        },
    ...MENU_ITEMS,
        {
        icon: <FontAwesomeIcon icon={faSignOut}/>,
        title: 'Log out',
        to: '/logout',
        separate: true,
        },
    ]

    return (
        <header className={cx('wrapper')}>
            <div className={cx('inner')}>
                <div className = {cx('logo')}>
                    <Link to = {config.routes.home} className={cx('logo-link')}>
                        <img src={images.logo} alt="TikTok" />
                    </Link>
                </div>

                <Search />
                
                    <div className={cx('actions')}>
                {currentUser ? (
                    <>
                    <Tippy delay={[0, 200]} content="Upload videos" placement="bottom">
                        <button className={cx('action-btn')}>
                            <UploadIcon />
                        </button>
                    </Tippy>
                    </>
                    
                ) : (
                        <>
                        <Button text>
                            Upload
                        </Button>
                        <Button  primary leftIcon = {<FontAwesomeIcon icon={faSignIn}/>}>
                            Log in
                        </Button>
                        </>
                    )}
                        <Menu
                            items={currentUser ? userMenu : MENU_ITEMS} onChange={handleMenuChange} >
                                {currentUser ? (
                                    <Image
                                    className={cx('user-avatar')}
                                    src="https://p16-sign-va.tiktokcdn.com/tos-useast2a-avt-0068-giso/2c6f3f0f5f3fbe2a8d4f0f2b1e6c0c7a~c5_100x100.jpeg?x-expires=1729222800&x-signature=1%2B%2FJYkq%2B%2F7gW7y%2B%2F1g9K4J9gQ%2F4%3D"
                                    alt="Nguyen Van A"
                                    fallback = "https://p16-sign-sg.tiktokcdn.com/tos-alisg-avt-0068/4f145ad2358ce54322005f37bad069ff~tplv-tiktokx-cropcenter:720:720.jpeg?dr=14579&refresh_token=f1382161&x-expires=1759467600&x-signature=%2BOd2xs8fy9693ScHoQCQvFIRVGo%3D&t=4d5b0474&ps=13740610&shp=a5d48078&shcp=81f88b70&idc=my"
                                />
                                ) : (
                                <button className={cx('more-btn')}>
                                    <FontAwesomeIcon icon={faEllipsisVertical}/>
                                </button>

                                )}
                        </Menu>
                    </div>
            </div>
        </header>
    );
}

export default Header;
