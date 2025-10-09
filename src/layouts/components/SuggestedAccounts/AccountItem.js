import PropTypes from 'prop-types';
import classNames from 'classnames/bind';
import styles from './SuggestedAccounts.module.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { Wrapper as PopperWrapper } from '~/components/Popper';
import Tippy from '@tippyjs/react';
import AccountPreview from './AccountPreview';

const cx = classNames.bind(styles)

function AccountItem() {

    const renderPreview = (props) => {
        return (
            <div tabIndex='-1' {...props}>
                <PopperWrapper>
                    <AccountPreview />
                </PopperWrapper>
            </div>
        )
    }

    return ( 
        <div>
            <Tippy
                interactive
                delay={[800, 0]}
                placement='bottom'
                offset={[-20, 0]}
                render={renderPreview}
            >
                <div className={cx('account-item')}>
                    <img 
                    className={cx('avatar')} 
                    src='https://p16-sign-sg.tiktokcdn.com/tos-alisg-avt-0068/0af790d3c3859ed73d9de18585a37f86~tplv-tiktokx-cropcenter:100:100.jpeg?dr=14579&refresh_token=ba7bdf4f&x-expires=1760083200&x-signature=vfFyPjdfl0zrzoex2%2BhNJgnWvmg%3D&t=4d5b0474&ps=13740610&shp=a5d48078&shcp=81f88b70&idc=my2'
                    alt=''
                    />
        
                    <div className={cx('item-info')} >
                        <p className={cx('nickname')}>
                            <strong>quocnguyenphu</strong>
                            <FontAwesomeIcon className={cx('check')} icon={faCheckCircle} />
                        </p>
                        <p className={cx('name')}>Quốc Nguyễn Phú</p>
                    </div>
                </div>
            </Tippy>
        </div>
     );
}

export default AccountItem;
