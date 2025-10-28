import React from 'react';
import loader from '../assets/PickleRick.jpg';

export class Loader extends React.Component {
  render(): React.ReactNode {
    return (
      <img src={loader} alt="loader" className='size-50 m-10 mx-auto animate-spin'/>
    );
  }
}
