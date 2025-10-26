import stickers from "../../data/stickers.json";
import { Component } from "react";
import StickerItem from "../StickerItem/StickerItem";

class StickerList extends Component {
  state = {
    stickers: stickers,
  };
  render() {
    // console.log(stickers);
    return (
      <>
        <ul onClick={this.props.method}>
          {stickers.map((sticker) => {
            return <StickerItem sticker={sticker} key={sticker.label} />;
          })}
        </ul>
      </>
    );
  }
}

export default StickerList;
