
import React, {useState, useEffect} from 'react';
import {Link} from "react-router-dom";
import $ from "jquery";

import GLOBALS from '../elements/Globals';
import Loader from '../elements/Loader';

const createMarkup = (htmlString) => {
  return { __html: htmlString };
};

const BodyscanBrekdownInjury = (props) => {

  useEffect(() => {

    $('.scan .item').on('click', function(){
      $("html, body").animate({ scrollTop: 0 }, "slow");
    })

  }, []);
  
  return (
    <div className="mvpBgContainer mvp_container" id="newsMainContent99">
  {/* <div class="ad d-none d-md-block">
	<input type="hidden" name="IL_IN_ARTICLE">
</div> */}
  <div className="service_content pt-4" id="scan_flash" style={{minHeight: 58, width: '100%', marginTop: '0px', marginBottom: '-10px'}}>
    <div id="middle_inner_wraper1">
  <div id="body-scan-injury" className="row nomargin">
    <div id="male-body-cont" className="col-sm-12 d-flex justify-content-center">
      <div className="scan" id="scan">
        <img title="Male Injuries" alt="Male Injuries" data-src="https://www.mvpboxing.com/assets/body-scan-injuries/body_scan_male001.png" style={{marginRight: '100px'}} className="maleImage ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/body_scan_male001.png" />
        <div className="scan01" />
        <a target="_blank" title="Head Injury" href="https://www.mvpboxing.com/body-injury/male-head-injury" className="item item1"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item1.png" title="Head Injury" alt="Head Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item1.png" /></a>
        <a target="_blank" title="Facial Injury" href="https://www.mvpboxing.com/body-injury/male-facial-injury" className="item item2"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item2.png" title="Facial Injury" alt="Facial Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item2.png" /></a>
        <a target="_blank" title="Shoulder Injury" href="https://www.mvpboxing.com/body-injury/male-shoulder-injury" className="item item3"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item3.png" title="Shoulder Injury" alt="Shoulder Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item3.png" /></a>
        <a target="_blank" title="Wrist Injury" href="https://www.mvpboxing.com/body-injury/male-wrist-injury" className="item item4"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item4.png" title="Wrist Injury" alt="Wrist Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item4.png" /></a>
        <a target="_blank" title="Lowback Injury" href="https://www.mvpboxing.com/body-injury/male-lowback-injury" className="item item5"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item6.png" title="Lowback Injury" alt="Lowback Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item6.png" /></a>
        <a target="_blank" title="Elbow Injury" href="https://www.mvpboxing.com/body-injury/male-elbow-injury" className="item item6"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item5.png" title="Elbow Injury" alt="Elbow Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item5.png" /></a>
        <a target="_blank" title="Lowback Injury" href="https://www.mvpboxing.com/body-injury/male-lowback-injury" className="item item7"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item7.png" title="Lowback Injury" alt="Lowback Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item7.png" /></a>
        <a target="_blank" title="Knee Injury" href="https://www.mvpboxing.com/body-injury/male-knee-injury" className="item item8"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item8.png" title="Knee Injury" alt="Knee Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item8.png" /></a>
        <a target="_blank" title="Lowerleg Injury" href="https://www.mvpboxing.com/body-injury/male-lowerleg-injury" className="item item9"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item9.png" title="Lowerleg Injury" alt="Lowerleg Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item9.png" /></a>
        <a target="_blank" title="Foot Injury" href="https://www.mvpboxing.com/body-injury/male-foot-injury" className="item item10"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item10.png" title="Foot Injury" alt="Foot Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item10.png" /></a>
        <a target="_blank" title="Ankle Injury" href="https://www.mvpboxing.com/body-injury/male-ankle-injury" className="item item11"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item11.png" title="Ankle Injury" alt="Ankle Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item11.png" /></a>
      </div>
    </div>
    <div id="female-body-cont" className="col-sm-12 d-flex justify-content-center">
      <div className="scan" id="scan02">
        <img title="Female Injuries" style={{marginRight:'100px'}} alt="Female Injuries" data-src="https://www.mvpboxing.com/assets/body-scan-injuries/body_scan_female001.png" className=" lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/body_scan_female001.png" />
        <div className="scan02" />
        <a target="_blank" title="Shoulder Injury" href="https://www.mvpboxing.com/body-injury/female-shoulder-injury" className="item item1"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item3.png" title="Shoulder Injury" alt="Shoulder Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item3.png" /></a>
        <a target="_blank" title="Elbow Injury" href="https://www.mvpboxing.com/body-injury/female-elbow-injury" className="item item2"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item5.png" title="Elbow Injury" alt="Elbow Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item5.png" /></a>
        <a target="_blank" title="Wrist Injury" href="https://www.mvpboxing.com/body-injury/female-wrist-injury" className="item item3"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item4.png" title="Wrist Injury" alt="Wrist Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item4.png" /></a>
        <a target="_blank" title="Lowback Injury" href="https://www.mvpboxing.com/body-injury/female-lowback-injury" className="item item4"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item6.png" title="Lowback Injury" alt="Lowback Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item6.png" /></a>
        <a target="_blank" title="Knee Injury" href="https://www.mvpboxing.com/body-injury/female-knee-injury" className="item item5"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item8.png" title="Knee Injury" alt="Knee Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item8.png" /></a>
        <a target="_blank" title="Lowerleg Injury" href="https://www.mvpboxing.com/body-injury/female-lowerleg-injury" className="item item6"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item9.png" title="Lowerleg Injury" alt="Lowerleg Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item9.png" /></a>
        <a target="_blank" title="Ankle Injury" href="https://www.mvpboxing.com/body-injury/female-ankle-injury" className="item item7"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item11.png" title="Ankle Injury" alt="Ankle Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item11.png" /></a>
        <a target="_blank" title="Foot Injury" href="https://www.mvpboxing.com/body-injury/female-foot-injury" className="item item8"><img data-src="https://www.mvpboxing.com/assets/body-scan-injuries/item10.png" title="Foot Injury" alt="Foot Injury" className="img ls-is-cached lazyloaded" src="https://www.mvpboxing.com/assets/body-scan-injuries/item10.png" /></a>
      </div>
    </div>
  </div>{/* ends (#body-scan-injury) */}
</div>

    {/* ends (#middle_inner_wraper) */}
  </div>
  {/* ends (.service_content) */}
  {/* <div class="ad">
  <input type="hidden" name="IL_IN_ARTICLE">
    </div> */}
</div>
  )
};

export default BodyscanBrekdownInjury;