import React from 'react';

export class Footer extends React.Component {
  render(): React.ReactNode {
    return (
      <footer className="w-full h-[100%] flex justify-center items-center text-white bg-black">
        <a href="https://github.com/litelp" target="_blank">
          GitHub
        </a>
      </footer>
    );
  }
}
