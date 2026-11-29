/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 210.0, "minX": 0.0, "maxY": 925.0, "series": [{"data": [[0.0, 210.0], [0.1, 211.0], [0.2, 212.0], [0.3, 212.0], [0.4, 224.0], [0.5, 225.0], [0.6, 225.0], [0.7, 228.0], [0.8, 229.0], [0.9, 229.0], [1.0, 229.0], [1.1, 230.0], [1.2, 232.0], [1.3, 236.0], [1.4, 236.0], [1.5, 239.0], [1.6, 239.0], [1.7, 239.0], [1.8, 242.0], [1.9, 244.0], [2.0, 249.0], [2.1, 249.0], [2.2, 251.0], [2.3, 251.0], [2.4, 251.0], [2.5, 251.0], [2.6, 251.0], [2.7, 251.0], [2.8, 251.0], [2.9, 252.0], [3.0, 252.0], [3.1, 252.0], [3.2, 254.0], [3.3, 254.0], [3.4, 254.0], [3.5, 255.0], [3.6, 255.0], [3.7, 258.0], [3.8, 260.0], [3.9, 263.0], [4.0, 263.0], [4.1, 263.0], [4.2, 265.0], [4.3, 265.0], [4.4, 265.0], [4.5, 265.0], [4.6, 265.0], [4.7, 267.0], [4.8, 267.0], [4.9, 267.0], [5.0, 268.0], [5.1, 269.0], [5.2, 269.0], [5.3, 269.0], [5.4, 269.0], [5.5, 269.0], [5.6, 269.0], [5.7, 270.0], [5.8, 270.0], [5.9, 270.0], [6.0, 270.0], [6.1, 270.0], [6.2, 270.0], [6.3, 270.0], [6.4, 270.0], [6.5, 270.0], [6.6, 270.0], [6.7, 270.0], [6.8, 270.0], [6.9, 270.0], [7.0, 270.0], [7.1, 271.0], [7.2, 271.0], [7.3, 271.0], [7.4, 271.0], [7.5, 271.0], [7.6, 272.0], [7.7, 272.0], [7.8, 272.0], [7.9, 272.0], [8.0, 272.0], [8.1, 272.0], [8.2, 273.0], [8.3, 273.0], [8.4, 273.0], [8.5, 273.0], [8.6, 274.0], [8.7, 274.0], [8.8, 274.0], [8.9, 274.0], [9.0, 274.0], [9.1, 274.0], [9.2, 275.0], [9.3, 276.0], [9.4, 277.0], [9.5, 278.0], [9.6, 279.0], [9.7, 280.0], [9.8, 281.0], [9.9, 281.0], [10.0, 281.0], [10.1, 281.0], [10.2, 281.0], [10.3, 282.0], [10.4, 282.0], [10.5, 283.0], [10.6, 283.0], [10.7, 283.0], [10.8, 283.0], [10.9, 285.0], [11.0, 285.0], [11.1, 286.0], [11.2, 286.0], [11.3, 287.0], [11.4, 287.0], [11.5, 287.0], [11.6, 288.0], [11.7, 288.0], [11.8, 288.0], [11.9, 289.0], [12.0, 289.0], [12.1, 289.0], [12.2, 290.0], [12.3, 291.0], [12.4, 291.0], [12.5, 292.0], [12.6, 292.0], [12.7, 292.0], [12.8, 294.0], [12.9, 295.0], [13.0, 296.0], [13.1, 297.0], [13.2, 298.0], [13.3, 298.0], [13.4, 299.0], [13.5, 299.0], [13.6, 299.0], [13.7, 300.0], [13.8, 300.0], [13.9, 302.0], [14.0, 302.0], [14.1, 303.0], [14.2, 303.0], [14.3, 303.0], [14.4, 305.0], [14.5, 305.0], [14.6, 307.0], [14.7, 308.0], [14.8, 308.0], [14.9, 310.0], [15.0, 310.0], [15.1, 311.0], [15.2, 311.0], [15.3, 313.0], [15.4, 314.0], [15.5, 315.0], [15.6, 315.0], [15.7, 316.0], [15.8, 316.0], [15.9, 316.0], [16.0, 316.0], [16.1, 317.0], [16.2, 318.0], [16.3, 319.0], [16.4, 319.0], [16.5, 320.0], [16.6, 320.0], [16.7, 320.0], [16.8, 321.0], [16.9, 321.0], [17.0, 322.0], [17.1, 323.0], [17.2, 324.0], [17.3, 325.0], [17.4, 325.0], [17.5, 327.0], [17.6, 328.0], [17.7, 331.0], [17.8, 333.0], [17.9, 333.0], [18.0, 333.0], [18.1, 335.0], [18.2, 335.0], [18.3, 336.0], [18.4, 336.0], [18.5, 337.0], [18.6, 338.0], [18.7, 338.0], [18.8, 339.0], [18.9, 339.0], [19.0, 340.0], [19.1, 340.0], [19.2, 340.0], [19.3, 341.0], [19.4, 341.0], [19.5, 343.0], [19.6, 343.0], [19.7, 343.0], [19.8, 343.0], [19.9, 343.0], [20.0, 344.0], [20.1, 345.0], [20.2, 346.0], [20.3, 346.0], [20.4, 347.0], [20.5, 348.0], [20.6, 348.0], [20.7, 350.0], [20.8, 351.0], [20.9, 351.0], [21.0, 352.0], [21.1, 353.0], [21.2, 353.0], [21.3, 355.0], [21.4, 355.0], [21.5, 355.0], [21.6, 355.0], [21.7, 356.0], [21.8, 357.0], [21.9, 357.0], [22.0, 357.0], [22.1, 357.0], [22.2, 357.0], [22.3, 357.0], [22.4, 358.0], [22.5, 358.0], [22.6, 358.0], [22.7, 358.0], [22.8, 358.0], [22.9, 359.0], [23.0, 359.0], [23.1, 360.0], [23.2, 360.0], [23.3, 360.0], [23.4, 361.0], [23.5, 361.0], [23.6, 362.0], [23.7, 362.0], [23.8, 362.0], [23.9, 362.0], [24.0, 362.0], [24.1, 363.0], [24.2, 363.0], [24.3, 364.0], [24.4, 364.0], [24.5, 364.0], [24.6, 364.0], [24.7, 365.0], [24.8, 365.0], [24.9, 365.0], [25.0, 366.0], [25.1, 366.0], [25.2, 366.0], [25.3, 366.0], [25.4, 366.0], [25.5, 366.0], [25.6, 367.0], [25.7, 367.0], [25.8, 367.0], [25.9, 367.0], [26.0, 367.0], [26.1, 368.0], [26.2, 368.0], [26.3, 368.0], [26.4, 368.0], [26.5, 369.0], [26.6, 369.0], [26.7, 369.0], [26.8, 369.0], [26.9, 369.0], [27.0, 369.0], [27.1, 370.0], [27.2, 370.0], [27.3, 370.0], [27.4, 371.0], [27.5, 371.0], [27.6, 372.0], [27.7, 372.0], [27.8, 374.0], [27.9, 374.0], [28.0, 374.0], [28.1, 374.0], [28.2, 374.0], [28.3, 375.0], [28.4, 375.0], [28.5, 376.0], [28.6, 376.0], [28.7, 376.0], [28.8, 376.0], [28.9, 376.0], [29.0, 377.0], [29.1, 377.0], [29.2, 377.0], [29.3, 378.0], [29.4, 378.0], [29.5, 378.0], [29.6, 379.0], [29.7, 379.0], [29.8, 379.0], [29.9, 379.0], [30.0, 380.0], [30.1, 380.0], [30.2, 380.0], [30.3, 380.0], [30.4, 381.0], [30.5, 381.0], [30.6, 381.0], [30.7, 381.0], [30.8, 381.0], [30.9, 381.0], [31.0, 381.0], [31.1, 381.0], [31.2, 383.0], [31.3, 383.0], [31.4, 383.0], [31.5, 385.0], [31.6, 385.0], [31.7, 385.0], [31.8, 385.0], [31.9, 385.0], [32.0, 385.0], [32.1, 386.0], [32.2, 386.0], [32.3, 386.0], [32.4, 386.0], [32.5, 386.0], [32.6, 386.0], [32.7, 386.0], [32.8, 387.0], [32.9, 387.0], [33.0, 389.0], [33.1, 389.0], [33.2, 389.0], [33.3, 389.0], [33.4, 390.0], [33.5, 390.0], [33.6, 390.0], [33.7, 391.0], [33.8, 391.0], [33.9, 392.0], [34.0, 393.0], [34.1, 393.0], [34.2, 393.0], [34.3, 394.0], [34.4, 394.0], [34.5, 395.0], [34.6, 395.0], [34.7, 396.0], [34.8, 396.0], [34.9, 396.0], [35.0, 397.0], [35.1, 397.0], [35.2, 397.0], [35.3, 398.0], [35.4, 399.0], [35.5, 399.0], [35.6, 399.0], [35.7, 399.0], [35.8, 399.0], [35.9, 399.0], [36.0, 399.0], [36.1, 400.0], [36.2, 400.0], [36.3, 400.0], [36.4, 400.0], [36.5, 401.0], [36.6, 401.0], [36.7, 401.0], [36.8, 402.0], [36.9, 403.0], [37.0, 405.0], [37.1, 405.0], [37.2, 405.0], [37.3, 405.0], [37.4, 406.0], [37.5, 406.0], [37.6, 406.0], [37.7, 406.0], [37.8, 407.0], [37.9, 407.0], [38.0, 407.0], [38.1, 408.0], [38.2, 408.0], [38.3, 409.0], [38.4, 409.0], [38.5, 410.0], [38.6, 410.0], [38.7, 410.0], [38.8, 410.0], [38.9, 411.0], [39.0, 411.0], [39.1, 411.0], [39.2, 412.0], [39.3, 412.0], [39.4, 412.0], [39.5, 412.0], [39.6, 412.0], [39.7, 413.0], [39.8, 414.0], [39.9, 414.0], [40.0, 414.0], [40.1, 414.0], [40.2, 414.0], [40.3, 414.0], [40.4, 414.0], [40.5, 414.0], [40.6, 415.0], [40.7, 415.0], [40.8, 415.0], [40.9, 416.0], [41.0, 416.0], [41.1, 416.0], [41.2, 417.0], [41.3, 417.0], [41.4, 417.0], [41.5, 418.0], [41.6, 419.0], [41.7, 419.0], [41.8, 420.0], [41.9, 421.0], [42.0, 421.0], [42.1, 421.0], [42.2, 422.0], [42.3, 422.0], [42.4, 423.0], [42.5, 423.0], [42.6, 423.0], [42.7, 424.0], [42.8, 425.0], [42.9, 425.0], [43.0, 425.0], [43.1, 427.0], [43.2, 428.0], [43.3, 428.0], [43.4, 428.0], [43.5, 429.0], [43.6, 429.0], [43.7, 430.0], [43.8, 430.0], [43.9, 431.0], [44.0, 431.0], [44.1, 431.0], [44.2, 431.0], [44.3, 431.0], [44.4, 431.0], [44.5, 432.0], [44.6, 433.0], [44.7, 433.0], [44.8, 433.0], [44.9, 434.0], [45.0, 434.0], [45.1, 435.0], [45.2, 435.0], [45.3, 436.0], [45.4, 436.0], [45.5, 436.0], [45.6, 436.0], [45.7, 437.0], [45.8, 437.0], [45.9, 438.0], [46.0, 438.0], [46.1, 438.0], [46.2, 438.0], [46.3, 439.0], [46.4, 440.0], [46.5, 440.0], [46.6, 441.0], [46.7, 441.0], [46.8, 442.0], [46.9, 442.0], [47.0, 442.0], [47.1, 442.0], [47.2, 442.0], [47.3, 443.0], [47.4, 443.0], [47.5, 445.0], [47.6, 445.0], [47.7, 445.0], [47.8, 445.0], [47.9, 445.0], [48.0, 445.0], [48.1, 445.0], [48.2, 446.0], [48.3, 446.0], [48.4, 446.0], [48.5, 447.0], [48.6, 447.0], [48.7, 447.0], [48.8, 447.0], [48.9, 447.0], [49.0, 447.0], [49.1, 447.0], [49.2, 448.0], [49.3, 448.0], [49.4, 448.0], [49.5, 449.0], [49.6, 450.0], [49.7, 450.0], [49.8, 450.0], [49.9, 450.0], [50.0, 451.0], [50.1, 451.0], [50.2, 451.0], [50.3, 451.0], [50.4, 451.0], [50.5, 452.0], [50.6, 453.0], [50.7, 453.0], [50.8, 454.0], [50.9, 454.0], [51.0, 454.0], [51.1, 454.0], [51.2, 454.0], [51.3, 455.0], [51.4, 455.0], [51.5, 457.0], [51.6, 457.0], [51.7, 457.0], [51.8, 458.0], [51.9, 458.0], [52.0, 460.0], [52.1, 460.0], [52.2, 460.0], [52.3, 461.0], [52.4, 461.0], [52.5, 461.0], [52.6, 461.0], [52.7, 461.0], [52.8, 462.0], [52.9, 462.0], [53.0, 462.0], [53.1, 463.0], [53.2, 465.0], [53.3, 466.0], [53.4, 467.0], [53.5, 467.0], [53.6, 467.0], [53.7, 468.0], [53.8, 468.0], [53.9, 469.0], [54.0, 470.0], [54.1, 471.0], [54.2, 471.0], [54.3, 472.0], [54.4, 472.0], [54.5, 473.0], [54.6, 474.0], [54.7, 474.0], [54.8, 474.0], [54.9, 474.0], [55.0, 475.0], [55.1, 475.0], [55.2, 475.0], [55.3, 476.0], [55.4, 476.0], [55.5, 476.0], [55.6, 477.0], [55.7, 477.0], [55.8, 478.0], [55.9, 478.0], [56.0, 479.0], [56.1, 479.0], [56.2, 479.0], [56.3, 482.0], [56.4, 482.0], [56.5, 483.0], [56.6, 483.0], [56.7, 483.0], [56.8, 483.0], [56.9, 484.0], [57.0, 484.0], [57.1, 484.0], [57.2, 484.0], [57.3, 484.0], [57.4, 485.0], [57.5, 485.0], [57.6, 486.0], [57.7, 486.0], [57.8, 486.0], [57.9, 487.0], [58.0, 487.0], [58.1, 489.0], [58.2, 490.0], [58.3, 491.0], [58.4, 491.0], [58.5, 493.0], [58.6, 494.0], [58.7, 494.0], [58.8, 496.0], [58.9, 496.0], [59.0, 496.0], [59.1, 496.0], [59.2, 497.0], [59.3, 499.0], [59.4, 500.0], [59.5, 501.0], [59.6, 501.0], [59.7, 501.0], [59.8, 501.0], [59.9, 501.0], [60.0, 502.0], [60.1, 502.0], [60.2, 504.0], [60.3, 504.0], [60.4, 504.0], [60.5, 504.0], [60.6, 505.0], [60.7, 506.0], [60.8, 506.0], [60.9, 507.0], [61.0, 507.0], [61.1, 508.0], [61.2, 509.0], [61.3, 510.0], [61.4, 510.0], [61.5, 511.0], [61.6, 511.0], [61.7, 511.0], [61.8, 511.0], [61.9, 512.0], [62.0, 512.0], [62.1, 513.0], [62.2, 513.0], [62.3, 513.0], [62.4, 513.0], [62.5, 513.0], [62.6, 515.0], [62.7, 515.0], [62.8, 516.0], [62.9, 516.0], [63.0, 517.0], [63.1, 517.0], [63.2, 517.0], [63.3, 518.0], [63.4, 518.0], [63.5, 519.0], [63.6, 519.0], [63.7, 521.0], [63.8, 522.0], [63.9, 522.0], [64.0, 522.0], [64.1, 522.0], [64.2, 523.0], [64.3, 524.0], [64.4, 525.0], [64.5, 525.0], [64.6, 525.0], [64.7, 526.0], [64.8, 527.0], [64.9, 527.0], [65.0, 528.0], [65.1, 529.0], [65.2, 529.0], [65.3, 529.0], [65.4, 530.0], [65.5, 530.0], [65.6, 531.0], [65.7, 531.0], [65.8, 531.0], [65.9, 531.0], [66.0, 532.0], [66.1, 532.0], [66.2, 533.0], [66.3, 534.0], [66.4, 534.0], [66.5, 534.0], [66.6, 534.0], [66.7, 535.0], [66.8, 536.0], [66.9, 537.0], [67.0, 538.0], [67.1, 538.0], [67.2, 538.0], [67.3, 539.0], [67.4, 540.0], [67.5, 542.0], [67.6, 542.0], [67.7, 543.0], [67.8, 543.0], [67.9, 544.0], [68.0, 545.0], [68.1, 545.0], [68.2, 545.0], [68.3, 546.0], [68.4, 546.0], [68.5, 547.0], [68.6, 547.0], [68.7, 548.0], [68.8, 548.0], [68.9, 549.0], [69.0, 549.0], [69.1, 550.0], [69.2, 551.0], [69.3, 551.0], [69.4, 555.0], [69.5, 555.0], [69.6, 557.0], [69.7, 558.0], [69.8, 559.0], [69.9, 560.0], [70.0, 562.0], [70.1, 564.0], [70.2, 566.0], [70.3, 568.0], [70.4, 568.0], [70.5, 569.0], [70.6, 570.0], [70.7, 572.0], [70.8, 575.0], [70.9, 578.0], [71.0, 578.0], [71.1, 578.0], [71.2, 578.0], [71.3, 579.0], [71.4, 580.0], [71.5, 580.0], [71.6, 580.0], [71.7, 581.0], [71.8, 581.0], [71.9, 582.0], [72.0, 583.0], [72.1, 583.0], [72.2, 583.0], [72.3, 585.0], [72.4, 585.0], [72.5, 585.0], [72.6, 585.0], [72.7, 586.0], [72.8, 588.0], [72.9, 588.0], [73.0, 588.0], [73.1, 589.0], [73.2, 589.0], [73.3, 590.0], [73.4, 591.0], [73.5, 592.0], [73.6, 592.0], [73.7, 593.0], [73.8, 593.0], [73.9, 593.0], [74.0, 594.0], [74.1, 595.0], [74.2, 597.0], [74.3, 598.0], [74.4, 598.0], [74.5, 599.0], [74.6, 600.0], [74.7, 601.0], [74.8, 601.0], [74.9, 601.0], [75.0, 603.0], [75.1, 603.0], [75.2, 606.0], [75.3, 607.0], [75.4, 608.0], [75.5, 609.0], [75.6, 609.0], [75.7, 610.0], [75.8, 611.0], [75.9, 612.0], [76.0, 613.0], [76.1, 614.0], [76.2, 614.0], [76.3, 615.0], [76.4, 615.0], [76.5, 616.0], [76.6, 617.0], [76.7, 617.0], [76.8, 617.0], [76.9, 618.0], [77.0, 619.0], [77.1, 619.0], [77.2, 619.0], [77.3, 620.0], [77.4, 620.0], [77.5, 623.0], [77.6, 624.0], [77.7, 624.0], [77.8, 625.0], [77.9, 627.0], [78.0, 627.0], [78.1, 627.0], [78.2, 628.0], [78.3, 628.0], [78.4, 629.0], [78.5, 629.0], [78.6, 630.0], [78.7, 634.0], [78.8, 635.0], [78.9, 635.0], [79.0, 636.0], [79.1, 636.0], [79.2, 638.0], [79.3, 638.0], [79.4, 639.0], [79.5, 639.0], [79.6, 639.0], [79.7, 640.0], [79.8, 640.0], [79.9, 641.0], [80.0, 641.0], [80.1, 642.0], [80.2, 642.0], [80.3, 646.0], [80.4, 646.0], [80.5, 647.0], [80.6, 648.0], [80.7, 648.0], [80.8, 651.0], [80.9, 651.0], [81.0, 652.0], [81.1, 652.0], [81.2, 653.0], [81.3, 653.0], [81.4, 653.0], [81.5, 655.0], [81.6, 656.0], [81.7, 656.0], [81.8, 656.0], [81.9, 656.0], [82.0, 657.0], [82.1, 658.0], [82.2, 658.0], [82.3, 659.0], [82.4, 660.0], [82.5, 660.0], [82.6, 661.0], [82.7, 661.0], [82.8, 661.0], [82.9, 662.0], [83.0, 664.0], [83.1, 665.0], [83.2, 666.0], [83.3, 666.0], [83.4, 668.0], [83.5, 669.0], [83.6, 669.0], [83.7, 670.0], [83.8, 671.0], [83.9, 671.0], [84.0, 672.0], [84.1, 673.0], [84.2, 674.0], [84.3, 674.0], [84.4, 676.0], [84.5, 676.0], [84.6, 677.0], [84.7, 677.0], [84.8, 678.0], [84.9, 679.0], [85.0, 679.0], [85.1, 679.0], [85.2, 679.0], [85.3, 680.0], [85.4, 680.0], [85.5, 680.0], [85.6, 681.0], [85.7, 681.0], [85.8, 681.0], [85.9, 684.0], [86.0, 684.0], [86.1, 685.0], [86.2, 686.0], [86.3, 686.0], [86.4, 687.0], [86.5, 687.0], [86.6, 687.0], [86.7, 687.0], [86.8, 688.0], [86.9, 688.0], [87.0, 689.0], [87.1, 691.0], [87.2, 692.0], [87.3, 692.0], [87.4, 692.0], [87.5, 692.0], [87.6, 693.0], [87.7, 693.0], [87.8, 694.0], [87.9, 695.0], [88.0, 695.0], [88.1, 696.0], [88.2, 697.0], [88.3, 698.0], [88.4, 699.0], [88.5, 699.0], [88.6, 701.0], [88.7, 704.0], [88.8, 706.0], [88.9, 706.0], [89.0, 707.0], [89.1, 707.0], [89.2, 708.0], [89.3, 709.0], [89.4, 710.0], [89.5, 710.0], [89.6, 712.0], [89.7, 712.0], [89.8, 713.0], [89.9, 713.0], [90.0, 713.0], [90.1, 714.0], [90.2, 714.0], [90.3, 715.0], [90.4, 716.0], [90.5, 716.0], [90.6, 718.0], [90.7, 719.0], [90.8, 720.0], [90.9, 720.0], [91.0, 722.0], [91.1, 722.0], [91.2, 722.0], [91.3, 723.0], [91.4, 724.0], [91.5, 724.0], [91.6, 724.0], [91.7, 724.0], [91.8, 724.0], [91.9, 727.0], [92.0, 728.0], [92.1, 729.0], [92.2, 729.0], [92.3, 730.0], [92.4, 731.0], [92.5, 733.0], [92.6, 733.0], [92.7, 734.0], [92.8, 736.0], [92.9, 736.0], [93.0, 741.0], [93.1, 742.0], [93.2, 742.0], [93.3, 742.0], [93.4, 743.0], [93.5, 743.0], [93.6, 743.0], [93.7, 744.0], [93.8, 744.0], [93.9, 746.0], [94.0, 746.0], [94.1, 747.0], [94.2, 747.0], [94.3, 747.0], [94.4, 749.0], [94.5, 752.0], [94.6, 756.0], [94.7, 756.0], [94.8, 756.0], [94.9, 757.0], [95.0, 757.0], [95.1, 758.0], [95.2, 758.0], [95.3, 760.0], [95.4, 760.0], [95.5, 762.0], [95.6, 762.0], [95.7, 764.0], [95.8, 764.0], [95.9, 764.0], [96.0, 765.0], [96.1, 767.0], [96.2, 767.0], [96.3, 770.0], [96.4, 771.0], [96.5, 775.0], [96.6, 781.0], [96.7, 782.0], [96.8, 785.0], [96.9, 790.0], [97.0, 790.0], [97.1, 795.0], [97.2, 795.0], [97.3, 797.0], [97.4, 797.0], [97.5, 803.0], [97.6, 804.0], [97.7, 806.0], [97.8, 807.0], [97.9, 807.0], [98.0, 810.0], [98.1, 813.0], [98.2, 815.0], [98.3, 816.0], [98.4, 818.0], [98.5, 822.0], [98.6, 829.0], [98.7, 851.0], [98.8, 854.0], [98.9, 856.0], [99.0, 859.0], [99.1, 860.0], [99.2, 870.0], [99.3, 876.0], [99.4, 881.0], [99.5, 883.0], [99.6, 888.0], [99.7, 904.0], [99.8, 917.0], [99.9, 925.0]], "isOverall": false, "label": "POST /login", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 3.0, "minX": 200.0, "maxY": 233.0, "series": [{"data": [[300.0, 223.0], [600.0, 140.0], [700.0, 89.0], [200.0, 137.0], [400.0, 233.0], [800.0, 22.0], [900.0, 3.0], [500.0, 153.0]], "isOverall": false, "label": "POST /login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 900.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 406.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 594.0, "series": [{"data": [[0.0, 594.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 406.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 17.524999999999984, "minX": 1.79597682E12, "maxY": 17.524999999999984, "series": [{"data": [[1.79597682E12, 17.524999999999984]], "isOverall": false, "label": "Virtual users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79597682E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 234.66666666666666, "minX": 1.0, "maxY": 542.5279878971253, "series": [{"data": [[2.0, 234.66666666666666], [8.0, 329.9166666666667], [9.0, 301.05555555555554], [10.0, 287.1666666666667], [11.0, 281.9230769230769], [3.0, 253.5], [12.0, 342.92307692307685], [13.0, 294.57142857142856], [14.0, 373.29268292682923], [15.0, 392.7826086956522], [4.0, 269.59999999999997], [16.0, 398.6470588235294], [1.0, 245.75], [17.0, 424.44444444444446], [18.0, 491.6304347826087], [19.0, 409.1818181818182], [5.0, 277.6363636363636], [20.0, 542.5279878971253], [6.0, 275.87499999999994], [7.0, 280.5]], "isOverall": false, "label": "POST /login", "isController": false}, {"data": [[17.524999999999984, 482.03099999999966]], "isOverall": false, "label": "POST /login-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 20.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 3916.6666666666665, "minX": 1.79597682E12, "maxY": 6000.0, "series": [{"data": [[1.79597682E12, 6000.0]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79597682E12, 3916.6666666666665]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79597682E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 482.03099999999966, "minX": 1.79597682E12, "maxY": 482.03099999999966, "series": [{"data": [[1.79597682E12, 482.03099999999966]], "isOverall": false, "label": "POST /login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79597682E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 482.0219999999992, "minX": 1.79597682E12, "maxY": 482.0219999999992, "series": [{"data": [[1.79597682E12, 482.0219999999992]], "isOverall": false, "label": "POST /login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79597682E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.028999999999999988, "minX": 1.79597682E12, "maxY": 0.028999999999999988, "series": [{"data": [[1.79597682E12, 0.028999999999999988]], "isOverall": false, "label": "POST /login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79597682E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 210.0, "minX": 1.79597682E12, "maxY": 925.0, "series": [{"data": [[1.79597682E12, 925.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79597682E12, 210.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79597682E12, 713.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79597682E12, 858.97]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79597682E12, 451.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79597682E12, 757.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79597682E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 216.5, "minX": 1.0, "maxY": 546.5, "series": [{"data": [[2.0, 216.5], [33.0, 479.0], [35.0, 525.0], [34.0, 452.0], [36.0, 518.5], [9.0, 272.0], [39.0, 546.5], [38.0, 543.0], [43.0, 412.0], [45.0, 272.0], [47.0, 298.0], [51.0, 377.0], [14.0, 251.0], [1.0, 239.0], [21.0, 315.0], [28.0, 352.0], [29.0, 269.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 51.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 215.0, "minX": 1.0, "maxY": 546.5, "series": [{"data": [[2.0, 215.0], [33.0, 479.0], [35.0, 525.0], [34.0, 452.0], [36.0, 518.5], [9.0, 272.0], [39.0, 546.5], [38.0, 543.0], [43.0, 412.0], [45.0, 272.0], [47.0, 298.0], [51.0, 377.0], [14.0, 251.0], [1.0, 239.0], [21.0, 315.0], [28.0, 352.0], [29.0, 269.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 51.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 16.666666666666668, "minX": 1.79597682E12, "maxY": 16.666666666666668, "series": [{"data": [[1.79597682E12, 16.666666666666668]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79597682E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 16.666666666666668, "minX": 1.79597682E12, "maxY": 16.666666666666668, "series": [{"data": [[1.79597682E12, 16.666666666666668]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79597682E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 16.666666666666668, "minX": 1.79597682E12, "maxY": 16.666666666666668, "series": [{"data": [[1.79597682E12, 16.666666666666668]], "isOverall": false, "label": "POST /login-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79597682E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 16.666666666666668, "minX": 1.79597682E12, "maxY": 16.666666666666668, "series": [{"data": [[1.79597682E12, 16.666666666666668]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79597682E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

