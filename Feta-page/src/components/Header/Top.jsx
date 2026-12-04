import React from 'react'
import "./top.css"
import navLogo from "../../assets/images/logo.svg"

const ProfileIcon = () => (
    <span className="profile_icon" aria-hidden="true">
        <span />
    </span>
)

const Top = () => {
    return (
        <div className="header_outer_container">
            <div className="header_container">
                <div className="header_left">
                    <a className="logo_link" href="/" aria-label="Feta Movies home">
                        <img className="header_logo" src={navLogo} alt="Feta Movies" />
                    </a>
                    <nav className="primary_navigation" aria-label="Primary navigation">
                        <ul>
                            <li><a className="active" href="/">Home</a></li>
                            <li><a href="/tv-shows">TV Shows</a></li>
                            <li><a href="/movies">Movies</a></li>
                            <li><a href="/latest">Latest</a></li>
                            <li><a href="/my-list">My List</a></li>
                            <li><a href="/languages">Browse by Languages</a></li>
                        </ul>
                    </nav>
                </div>

                <div className="header_right">
                    <button className="header_icon_button" type="button" aria-label="Search">
                        <span className="material-symbols-outlined" aria-hidden="true">search</span>
                    </button>
                    <button className="header_icon_button" type="button" aria-label="Notifications">
                        <span className="material-symbols-outlined" aria-hidden="true">notifications</span>
                    </button>
                    <button className="profile_button" type="button" aria-label="Account menu">
                        <ProfileIcon />
                        <span className="material-symbols-outlined profile_arrow" aria-hidden="true">arrow_drop_down</span>
                    </button>
                </div>

                <button className="mobile_menu_button" type="button" aria-label="Open navigation menu">
                    <span>Browse</span>
                    <span className="material-symbols-outlined" aria-hidden="true">arrow_drop_down</span>
                </button>
            </div>
        </div>
    )
}
export default Top