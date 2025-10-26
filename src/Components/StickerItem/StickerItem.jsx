import { Component } from "react";

class StickerItem extends Component {
  render() {
    // console.log(this.props.sticker);
    return (
      <>
        <li className="sticker__item" data-info={this.props.sticker.label}>
          <img className="sticker__img" src={this.props.sticker.img} alt={this.props.sticker.label}></img>
          <label>{this.props.sticker.label}</label>
        </li>
      </>
    );
  }
}

export default StickerItem;
