import PropTypes from 'prop-types';
import Button from '~/components/Button';
import classNames from 'classnames/bind';
import style from './Menu.module.scss';

const cx = classNames.bind(style);

function MenuItems({data, onClick}) {
    const classes = cx('menu-item', {
        separate: data.separate
    });
    return <Button className={classes}  to={data.to} leftIcon={data.icon} onClick={onClick} >
        {data.title}
    </Button>
}

MenuItems.propTypes = {
    data: PropTypes.object.isRequired,
    onClick: PropTypes.func,
}

export default MenuItems;