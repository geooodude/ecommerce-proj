import '../pages/Header.css';
import { NavLink } from 'react-router';
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

export function Header({ cart }) {
    let totalQuantity = 0;
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const searchText = searchParams.get('search');
    const [search, setSearch] = useState(searchText || '');
    cart.forEach((cartItem) => {
        totalQuantity += cartItem.quantity;
    });

    return (
        <>
            <div className="header">
                <div className="left-section">
                    <NavLink to="/" className="header-link">
                        <img className="logo"
                            src="images/logo-white.png" />
                        <img className="mobile-logo"
                            src="images/mobile-logo-white.png" />
                    </NavLink>
                </div>

                <div className="middle-section">
                    <input
                        className="search-bar"
                        type="text"
                        value={search}
                        placeholder="Search"
                        onChange={() => { setSearch(event.target.value) }}
                    />

                    <button className="search-button">
                        <img
                            className="search-icon"
                            src="images/icons/search-icon.png"
                            onClick={() => { navigate(`/?search=${search}`) }}
                        />
                    </button>
                </div>

                <div className="right-section">
                    <NavLink className="orders-link header-link" to="/orders">
                        <span className="orders-text">Orders</span>
                    </NavLink>

                    <NavLink className="cart-link header-link" to="/checkout">
                        <img className="cart-icon" src="images/icons/cart-icon.png" />
                        <div className="cart-quantity">{totalQuantity}</div>
                        <div className="cart-text">Cart</div>
                    </NavLink>
                </div>
            </div>
        </>
    )
}