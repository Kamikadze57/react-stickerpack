import stickers from "../../data/stickers.json";
import { Component } from "react";
import StickerItem from "../StickerItem/StickerItem";

class StickerList extends Component {
  state = {
    stickers: stickers,
  };
  render() {
    return (
      <>
        <ul className="sticker__list" onClick={this.props.method}>
          {stickers.map((sticker) => {
            return <StickerItem sticker={sticker} key={sticker.label} />;
          })}
        </ul>
      </>
    );
  }
}

export default StickerList;
