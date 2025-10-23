import React from 'react';

export class Loader extends React.Component {
  render(): React.ReactNode {
    return (
      <img src="src/assets/Pickle Rick.jpg" alt="loader" className='size-50 m-10 mx-auto animate-spin'/>
    );
  }
}
