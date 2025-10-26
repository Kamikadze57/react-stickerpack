import { Component } from "react";

class StickerItem extends Component {
  render() {
    // console.log(this.props.sticker);
    return (
      <>
        <li data-info={this.props.sticker.label}>
          <img src={this.props.sticker.img} alt={this.props.sticker.label}></img>
          <label>{this.props.sticker.label}</label>
        </li>
      </>
    );
  }
}

export default StickerItem;
