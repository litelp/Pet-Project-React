import React from "react";
import logo from '../assets/logo.png';

export class Header extends React.Component {
    render(): React.ReactNode {
        return (
            <header className="w-full p-3 text-white bg-black">
                <div className="w-70 h-25">
                    <img src={logo} alt="logo" />
                </div>
            </header>
        )
    }
}