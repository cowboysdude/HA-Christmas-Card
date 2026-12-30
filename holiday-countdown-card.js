/*
 * Holiday Countdown Card  v2.1.0   by cowboysdude
 * https://github.com/cowboysdude/HA-Christmas-Card
 *
 * Counts the days to Christmas, then to New Year's. On December 31 it turns into a
 * live clock with seconds. The last 10 seconds fill the whole screen, then fireworks.
 *
 * type: custom:holiday-countdown-card
 *
 * See it now: add ?countdown-demo to the address of the page the card is on.
 */
(() => {
// the artwork is built in, so this one file is all the card needs
const TREE = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 125%22 width=%22100%22 height=%22125%22%3E%0A%3Cstyle%3E%0A.tree{transform-origin:50px 110px;animation:sway 4s ease-in-out infinite}%0A@keyframes sway{0%25,100%25{transform:rotate(-1.5deg)}50%25{transform:rotate(1.5deg)}}%0A.star{transform-origin:50px 14px;animation:glow 1.6s ease-in-out infinite}%0A@keyframes glow{0%25,100%25{transform:scale(1);opacity:1}50%25{transform:scale(1.25);opacity:.75}}%0A.l{animation:blink 1.5s ease-in-out infinite}%0A@keyframes blink{0%25,100%25{opacity:1}50%25{opacity:.2}}%0A.snow{animation:fall 6s linear infinite;fill:%23fff;opacity:.8}%0A@keyframes fall{0%25{transform:translateY(-10px);opacity:0}10%25{opacity:.8}100%25{transform:translateY(125px);opacity:0}}%0A%3C/style%3E%0A%3Ccircle class=%22snow%22 cx=%2212%22 cy=%220%22 r=%221.5%22/%3E%3Ccircle class=%22snow%22 cx=%2288%22 cy=%220%22 r=%221.2%22 style=%22animation-delay:2s%22/%3E%3Ccircle class=%22snow%22 cx=%2222%22 cy=%220%22 r=%221%22 style=%22animation-delay:4s%22/%3E%3Ccircle class=%22snow%22 cx=%2280%22 cy=%220%22 r=%221.6%22 style=%22animation-delay:3s%22/%3E%0A%3Cg class=%22tree%22%3E%0A%3Crect x=%2244%22 y=%22104%22 width=%2212%22 height=%2214%22 rx=%222%22 fill=%22%237a4a2a%22/%3E%0A%3Cpolygon points=%2250,62 16,108 84,108%22 fill=%22%231f8a4c%22/%3E%0A%3Cpolygon points=%2250,40 22,84 78,84%22 fill=%22%2326a65b%22/%3E%0A%3Cpolygon points=%2250,18 30,60 70,60%22 fill=%22%232ecc71%22/%3E%0A%3Cpath d=%22M30 60 Q50 70 70 60%22 stroke=%22%23ffd23f%22 stroke-width=%221.5%22 fill=%22none%22 opacity=%22.7%22/%3E%0A%3Cpath d=%22M22 84 Q50 96 78 84%22 stroke=%22%23ffd23f%22 stroke-width=%221.5%22 fill=%22none%22 opacity=%22.7%22/%3E%0A%3Ccircle class=%22l%22 cx=%2250%22 cy=%2238%22 r=%223.2%22 fill=%22%23ff4d4d%22 style=%22animation-delay:0s%22/%3E%3Ccircle class=%22l%22 cx=%2242%22 cy=%2252%22 r=%223.2%22 fill=%22%23ffd23f%22 style=%22animation-delay:0.3s%22/%3E%3Ccircle class=%22l%22 cx=%2258%22 cy=%2250%22 r=%223.2%22 fill=%22%234dc3ff%22 style=%22animation-delay:0.6s%22/%3E%3Ccircle class=%22l%22 cx=%2236%22 cy=%2270%22 r=%223.2%22 fill=%22%23ff4d4d%22 style=%22animation-delay:0.9s%22/%3E%3Ccircle class=%22l%22 cx=%2250%22 cy=%2266%22 r=%223.2%22 fill=%22%23ffd23f%22 style=%22animation-delay:1.2s%22/%3E%3Ccircle class=%22l%22 cx=%2264%22 cy=%2272%22 r=%223.2%22 fill=%22%234dc3ff%22 style=%22animation-delay:0.45s%22/%3E%3Ccircle class=%22l%22 cx=%2230%22 cy=%2292%22 r=%223.2%22 fill=%22%23ffd23f%22 style=%22animation-delay:0.75s%22/%3E%3Ccircle class=%22l%22 cx=%2244%22 cy=%2288%22 r=%223.2%22 fill=%22%234dc3ff%22 style=%22animation-delay:1.05s%22/%3E%3Ccircle class=%22l%22 cx=%2258%22 cy=%2290%22 r=%223.2%22 fill=%22%23ff4d4d%22 style=%22animation-delay:0.15s%22/%3E%3Ccircle class=%22l%22 cx=%2271%22 cy=%2294%22 r=%223.2%22 fill=%22%23ffd23f%22 style=%22animation-delay:1.35s%22/%3E%0A%3C/g%3E%0A%3Cpolygon class=%22star%22 points=%2250,4 53,11 61,11 55,16 57,24 50,19 43,24 45,16 39,11 47,11%22 fill=%22%23ffd23f%22/%3E%0A%3C/svg%3E";
const CHAMPAGNE = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 140 125%22 width=%22140%22 height=%22125%22%3E%0A%3Cg transform=%22translate(10,0)%22%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%22-6;6;-6%22 dur=%223s%22 begin=%220s%22 repeatCount=%22indefinite%22/%3E%3Cpath d=%22M0,0 q7,6 0,12 q-7,6 0,12 q7,6 0,12 q-7,6 0,12 q7,6 0,12 q-7,6 0,12 q7,6 0,12 q-7,6 0,12%22 stroke=%22%23ff4d6d%22 stroke-width=%222.5%22 fill=%22none%22 stroke-linecap=%22round%22/%3E%3C/g%3E%3C/g%3E%3Cg transform=%22translate(30,0)%22%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%22-6;6;-6%22 dur=%223s%22 begin=%220.6s%22 repeatCount=%22indefinite%22/%3E%3Cpath d=%22M0,0 q-7,6 0,12 q7,6 0,12 q-7,6 0,12 q7,6 0,12%22 stroke=%22%23ffd23f%22 stroke-width=%222.5%22 fill=%22none%22 stroke-linecap=%22round%22/%3E%3C/g%3E%3C/g%3E%3Cg transform=%22translate(110,0)%22%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%22-6;6;-6%22 dur=%223s%22 begin=%220.3s%22 repeatCount=%22indefinite%22/%3E%3Cpath d=%22M0,0 q7,6 0,12 q-7,6 0,12 q7,6 0,12 q-7,6 0,12%22 stroke=%22%234dc3ff%22 stroke-width=%222.5%22 fill=%22none%22 stroke-linecap=%22round%22/%3E%3C/g%3E%3C/g%3E%3Cg transform=%22translate(130,0)%22%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%22-6;6;-6%22 dur=%223s%22 begin=%220.9s%22 repeatCount=%22indefinite%22/%3E%3Cpath d=%22M0,0 q-7,6 0,12 q7,6 0,12 q-7,6 0,12 q7,6 0,12 q-7,6 0,12 q7,6 0,12 q-7,6 0,12 q7,6 0,12%22 stroke=%22%23c77dff%22 stroke-width=%222.5%22 fill=%22none%22 stroke-linecap=%22round%22/%3E%3C/g%3E%3C/g%3E%0A%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%226,-8; 0,130%22 dur=%222.6s%22 begin=%220s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1%22 y=%22-2.5%22 width=%222%22 height=%225%22 fill=%22%23ff4d6d%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%2243,-8; 49,130%22 dur=%223.1s%22 begin=%220.37s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1.5%22 y=%22-2.5%22 width=%223%22 height=%225%22 fill=%22%23ffd23f%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221.4s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%2280,-8; 74,130%22 dur=%223.6s%22 begin=%220.74s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1.5%22 y=%22-2.5%22 width=%223%22 height=%225%22 fill=%22%234dc3ff%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221.8s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%22117,-8; 123,130%22 dur=%224.1s%22 begin=%221.1099999999999999s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1%22 y=%22-2.5%22 width=%222%22 height=%225%22 fill=%22%237bed9f%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%2226,-8; 20,130%22 dur=%222.6s%22 begin=%221.48s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1.5%22 y=%22-2.5%22 width=%223%22 height=%225%22 fill=%22%23c77dff%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221.4s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%2263,-8; 69,130%22 dur=%223.1s%22 begin=%221.85s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1.5%22 y=%22-2.5%22 width=%223%22 height=%225%22 fill=%22%23ff9f43%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221.8s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%22100,-8; 94,130%22 dur=%223.6s%22 begin=%222.2199999999999998s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1%22 y=%22-2.5%22 width=%222%22 height=%225%22 fill=%22%23ff4d6d%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%229,-8; 15,130%22 dur=%224.1s%22 begin=%222.59s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1.5%22 y=%22-2.5%22 width=%223%22 height=%225%22 fill=%22%23ffd23f%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221.4s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%2246,-8; 40,130%22 dur=%222.6s%22 begin=%222.96s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1.5%22 y=%22-2.5%22 width=%223%22 height=%225%22 fill=%22%234dc3ff%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221.8s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%2283,-8; 89,130%22 dur=%223.1s%22 begin=%220.33000000000000007s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1%22 y=%22-2.5%22 width=%222%22 height=%225%22 fill=%22%237bed9f%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%22120,-8; 114,130%22 dur=%223.6s%22 begin=%220.7000000000000002s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1.5%22 y=%22-2.5%22 width=%223%22 height=%225%22 fill=%22%23c77dff%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221.4s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%2229,-8; 35,130%22 dur=%224.1s%22 begin=%221.0700000000000003s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1.5%22 y=%22-2.5%22 width=%223%22 height=%225%22 fill=%22%23ff9f43%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221.8s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%2266,-8; 60,130%22 dur=%222.6s%22 begin=%221.4399999999999995s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1%22 y=%22-2.5%22 width=%222%22 height=%225%22 fill=%22%23ff4d6d%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%22103,-8; 109,130%22 dur=%223.1s%22 begin=%221.8099999999999996s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1.5%22 y=%22-2.5%22 width=%223%22 height=%225%22 fill=%22%23ffd23f%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221.4s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%2212,-8; 6,130%22 dur=%223.6s%22 begin=%222.1799999999999997s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1.5%22 y=%22-2.5%22 width=%223%22 height=%225%22 fill=%22%234dc3ff%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221.8s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22translate%22 values=%2249,-8; 55,130%22 dur=%224.1s%22 begin=%222.55s%22 repeatCount=%22indefinite%22/%3E%3Crect x=%22-1%22 y=%22-2.5%22 width=%222%22 height=%225%22 fill=%22%237bed9f%22%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%220;360%22 dur=%221s%22 repeatCount=%22indefinite%22/%3E%3C/rect%3E%3C/g%3E%0A%3Cg transform=%22translate(45,104)%22%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%228;20;20;8;8%22 keyTimes=%220;0.35;0.45;0.8;1%22 dur=%222.4s%22 repeatCount=%22indefinite%22/%3E%0A%3Cellipse cx=%220%22 cy=%220%22 rx=%228%22 ry=%222%22 fill=%22%23dfe6ee%22/%3E%3Crect x=%22-0.8%22 y=%22-24%22 width=%221.6%22 height=%2224%22 fill=%22%23dfe6ee%22/%3E%0A%3Cpath d=%22M-6,-30 Q0,-22 6,-30 L9,-62 L-9,-62 Z%22 fill=%22rgba(255,255,255,0.18)%22 stroke=%22%23dfe6ee%22 stroke-width=%221%22/%3E%0A%3Cpath d=%22M-5.4,-31 Q0,-24 5.4,-31 L7.8,-53 L-7.8,-53 Z%22 fill=%22%23f7c948%22/%3E%0A%3Cpath d=%22M-7.8,-53 L7.8,-53 L8.3,-56 L-8.3,-56 Z%22 fill=%22%23fff8e1%22/%3E%0A%3Ccircle cx=%22-4.0%22 r=%220.9%22 fill=%22%23fff%22 opacity=%22.8%22%3E%3Canimate attributeName=%22cy%22 values=%22-32;-54%22 dur=%221.2s%22 begin=%220s%22 repeatCount=%22indefinite%22/%3E%3Canimate attributeName=%22opacity%22 values=%22.9;0%22 dur=%221.2s%22 begin=%220s%22 repeatCount=%22indefinite%22/%3E%3C/circle%3E%3Ccircle cx=%22-1.3%22 r=%220.9%22 fill=%22%23fff%22 opacity=%22.8%22%3E%3Canimate attributeName=%22cy%22 values=%22-32;-54%22 dur=%221.45s%22 begin=%220.3s%22 repeatCount=%22indefinite%22/%3E%3Canimate attributeName=%22opacity%22 values=%22.9;0%22 dur=%221.45s%22 begin=%220.3s%22 repeatCount=%22indefinite%22/%3E%3C/circle%3E%3Ccircle cx=%221.4%22 r=%220.9%22 fill=%22%23fff%22 opacity=%22.8%22%3E%3Canimate attributeName=%22cy%22 values=%22-32;-54%22 dur=%221.7s%22 begin=%220.6s%22 repeatCount=%22indefinite%22/%3E%3Canimate attributeName=%22opacity%22 values=%22.9;0%22 dur=%221.7s%22 begin=%220.6s%22 repeatCount=%22indefinite%22/%3E%3C/circle%3E%3Ccircle cx=%224.1%22 r=%220.9%22 fill=%22%23fff%22 opacity=%22.8%22%3E%3Canimate attributeName=%22cy%22 values=%22-32;-54%22 dur=%221.95s%22 begin=%220.8999999999999999s%22 repeatCount=%22indefinite%22/%3E%3Canimate attributeName=%22opacity%22 values=%22.9;0%22 dur=%221.95s%22 begin=%220.8999999999999999s%22 repeatCount=%22indefinite%22/%3E%3C/circle%3E%3Ccircle cx=%226.8%22 r=%220.9%22 fill=%22%23fff%22 opacity=%22.8%22%3E%3Canimate attributeName=%22cy%22 values=%22-32;-54%22 dur=%222.2s%22 begin=%221.2s%22 repeatCount=%22indefinite%22/%3E%3Canimate attributeName=%22opacity%22 values=%22.9;0%22 dur=%222.2s%22 begin=%221.2s%22 repeatCount=%22indefinite%22/%3E%3C/circle%3E%3C/g%3E%3C/g%3E%3Cg transform=%22translate(95,104)%22%3E%3Cg%3E%3CanimateTransform attributeName=%22transform%22 type=%22rotate%22 values=%22-8;-20;-20;-8;-8%22 keyTimes=%220;0.35;0.45;0.8;1%22 dur=%222.4s%22 repeatCount=%22indefinite%22/%3E%0A%3Cellipse cx=%220%22 cy=%220%22 rx=%228%22 ry=%222%22 fill=%22%23dfe6ee%22/%3E%3Crect x=%22-0.8%22 y=%22-24%22 width=%221.6%22 height=%2224%22 fill=%22%23dfe6ee%22/%3E%0A%3Cpath d=%22M-6,-30 Q0,-22 6,-30 L9,-62 L-9,-62 Z%22 fill=%22rgba(255,255,255,0.18)%22 stroke=%22%23dfe6ee%22 stroke-width=%221%22/%3E%0A%3Cpath d=%22M-5.4,-31 Q0,-24 5.4,-31 L7.8,-53 L-7.8,-53 Z%22 fill=%22%23f7c948%22/%3E%0A%3Cpath d=%22M-7.8,-53 L7.8,-53 L8.3,-56 L-8.3,-56 Z%22 fill=%22%23fff8e1%22/%3E%0A%3Ccircle cx=%22-4.0%22 r=%220.9%22 fill=%22%23fff%22 opacity=%22.8%22%3E%3Canimate attributeName=%22cy%22 values=%22-32;-54%22 dur=%221.2s%22 begin=%220s%22 repeatCount=%22indefinite%22/%3E%3Canimate attributeName=%22opacity%22 values=%22.9;0%22 dur=%221.2s%22 begin=%220s%22 repeatCount=%22indefinite%22/%3E%3C/circle%3E%3Ccircle cx=%22-1.3%22 r=%220.9%22 fill=%22%23fff%22 opacity=%22.8%22%3E%3Canimate attributeName=%22cy%22 values=%22-32;-54%22 dur=%221.45s%22 begin=%220.3s%22 repeatCount=%22indefinite%22/%3E%3Canimate attributeName=%22opacity%22 values=%22.9;0%22 dur=%221.45s%22 begin=%220.3s%22 repeatCount=%22indefinite%22/%3E%3C/circle%3E%3Ccircle cx=%221.4%22 r=%220.9%22 fill=%22%23fff%22 opacity=%22.8%22%3E%3Canimate attributeName=%22cy%22 values=%22-32;-54%22 dur=%221.7s%22 begin=%220.6s%22 repeatCount=%22indefinite%22/%3E%3Canimate attributeName=%22opacity%22 values=%22.9;0%22 dur=%221.7s%22 begin=%220.6s%22 repeatCount=%22indefinite%22/%3E%3C/circle%3E%3Ccircle cx=%224.1%22 r=%220.9%22 fill=%22%23fff%22 opacity=%22.8%22%3E%3Canimate attributeName=%22cy%22 values=%22-32;-54%22 dur=%221.95s%22 begin=%220.8999999999999999s%22 repeatCount=%22indefinite%22/%3E%3Canimate attributeName=%22opacity%22 values=%22.9;0%22 dur=%221.95s%22 begin=%220.8999999999999999s%22 repeatCount=%22indefinite%22/%3E%3C/circle%3E%3Ccircle cx=%226.8%22 r=%220.9%22 fill=%22%23fff%22 opacity=%22.8%22%3E%3Canimate attributeName=%22cy%22 values=%22-32;-54%22 dur=%222.2s%22 begin=%221.2s%22 repeatCount=%22indefinite%22/%3E%3Canimate attributeName=%22opacity%22 values=%22.9;0%22 dur=%222.2s%22 begin=%221.2s%22 repeatCount=%22indefinite%22/%3E%3C/circle%3E%3C/g%3E%3C/g%3E%0A%3Cg transform=%22translate(70,38)%22%3E%3Cg opacity=%220%22%3E%3Canimate attributeName=%22opacity%22 values=%220;0;1;0;0%22 keyTimes=%220;0.33;0.4;0.55;1%22 dur=%222.4s%22 repeatCount=%22indefinite%22/%3E%3CanimateTransform attributeName=%22transform%22 type=%22scale%22 values=%220.4;0.4;1.3;0.4;0.4%22 keyTimes=%220;0.33;0.4;0.55;1%22 dur=%222.4s%22 repeatCount=%22indefinite%22/%3E%0A%3Cpath d=%22M0,-9 L2,-2 L9,0 L2,2 L0,9 L-2,2 L-9,0 L-2,-2 Z%22 fill=%22%23ffd23f%22/%3E%3Ccircle cx=%22-10%22 cy=%22-8%22 r=%221.5%22 fill=%22%23fff%22/%3E%3Ccircle cx=%2211%22 cy=%22-6%22 r=%221.2%22 fill=%22%23fff%22/%3E%3Ccircle cx=%229%22 cy=%229%22 r=%221.3%22 fill=%22%23ffd23f%22/%3E%3C/g%3E%3C/g%3E%0A%3C/svg%3E";

if (window.__holidayCountdown) return;
window.__holidayCountdown = true;

const HERE = new URL(import.meta.url);
// big finish: "all" = any page that is open, "card" = only where the card is showing, "off" = never
// set it on the card (finish: card) or on the resource address (&finish=card). The card's setting wins.
const STORE = "holiday-countdown-finish";
let finish = HERE.searchParams.get("finish");
try { finish = localStorage.getItem(STORE) || finish; } catch (e) { /* private window */ }
finish = (finish || "all").toLowerCase();
function setFinish(v) {
  try { v ? localStorage.setItem(STORE, v) : localStorage.removeItem(STORE); } catch (e) { /* private window */ }
  finish = String(v || HERE.searchParams.get("finish") || "all").toLowerCase();
}
const pad = (n) => String(n).padStart(2, "0");

// "shift" moves the clock for previews; it is 0 in normal use
let shift = 0;
const clock = () => new Date(Date.now() + shift);
function startAt(when, minutes) {
  const t = when instanceof Date ? when : new Date(String(when).replace(" ", "T") + (/\d:\d/.test(when) ? "" : "T12:00:00"));
  if (isNaN(t)) return;
  shift = t - Date.now();
  if (minutes) setTimeout(() => { shift = 0; }, minutes * 60000);
}
if (/[?&#]countdown-demo/.test(location.href)) startAt(new Date(new Date().getFullYear(), 11, 31, 23, 59, 36), 1);

function info() {
  const now = clock(), y = now.getFullYear(), m = now.getMonth(), d = now.getDate();
  if (m === 0 && d === 1) return { mode: "ny_day", since: now - new Date(y, 0, 1), year: y };
  if (m === 11 && d === 25) return { mode: "xmas_day", year: y };
  const ny = m === 11 && d > 25, target = ny ? new Date(y + 1, 0, 1) : new Date(y, 11, 25);
  const days = Math.round((target - new Date(y, m, d)) / 86400000);
  return ny && days === 1 ? { mode: "clock", left: target - now, year: y + 1, target } : { mode: ny ? "ny" : "xmas", days, year: y + 1, target };
}
const cards = new Set();

// ---------- the card ----------
class HolidayCountdownCard extends HTMLElement {
  setConfig(c) {
    this._c = c || {};
    // YAML reads a plain off as false
    setFinish(this._c.finish === false ? "off" : this._c.finish);
    if (this._c.preview) startAt(this._c.preview);
    if (this.shadowRoot) return;
    this.attachShadow({ mode: "open" }).innerHTML = `<style>
      ha-card{padding:16px;text-align:center;color:var(--primary-text-color)}
      img{display:block;margin:4px auto 10px}
      .big{font-size:clamp(30px,10cqw,48px);font-weight:700;line-height:1.15;margin:6px 0}
      .clock{font-size:clamp(44px,15cqw,84px);font-weight:700;letter-spacing:.01em;font-variant-numeric:tabular-nums;line-height:1.1;margin:4px 0;color:var(--countdown-color,#e5a32e);white-space:nowrap}
      .wrap{container-type:inline-size;width:100%}
      ha-card{display:block}b{display:block;font-weight:700;font-size:18px}
      small{display:block;margin-top:8px;font-size:14px;color:var(--secondary-text-color,#8b95a5)}
    </style><ha-card><img alt=""><div class="wrap"><div class="n"></div></div><b></b><small></small></ha-card>`;
  }
  set hass(h) { this._draw(); }
  connectedCallback() { cards.add(this); this._t = setInterval(() => this._draw(), 250); this._draw(); }
  disconnectedCallback() { cards.delete(this); clearInterval(this._t); }
  _draw() {
    const r = this.shadowRoot; if (!r) return;
    const x = info(), xmas = x.mode.startsWith("xmas");
    let n, cls = "n big", label = "", date = x.target ? x.target.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "";
    if (x.mode === "clock") {
      const s = Math.max(0, Math.ceil(x.left / 1000));
      n = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`; cls = "n clock"; label = `until ${x.year}`;
    } else if (x.mode === "ny_day") n = "HAPPY NEW YEAR!";
    else if (x.mode === "xmas_day") n = "MERRY CHRISTMAS!";
    else { n = String(x.days); label = `${x.days === 1 ? "day" : "days"} until ${xmas ? "Christmas" : "New Year's"}`; }
    const key = [n, label, date, xmas].join("|");
    if (key === this._key) return;
    this._key = key;
    const img = r.querySelector("img"), src = xmas ? TREE : CHAMPAGNE;
    if (img.src !== src) { img.src = src; img.width = Number(this._c.image_width) || (xmas ? 100 : 140); }
    const e = r.querySelector(".n"); e.className = cls; e.textContent = n;
    r.querySelector("b").textContent = label; r.querySelector("small").textContent = date;
  }
  getCardSize() { return 4; }
  getGridOptions() { return { columns: 12, rows: "auto" }; }
  static getStubConfig() { return {}; }
}
if (!customElements.get("holiday-countdown-card")) customElements.define("holiday-countdown-card", HolidayCountdownCard);
(window.customCards = window.customCards || []).push({ type: "holiday-countdown-card", name: "Holiday Countdown", description: "Christmas and New Year's countdown with a live clock and a big 10-9-8 finish" });

// ---------- the big finish: 10, 9, 8 ... fireworks ----------
let box = null, shown = null, cv, cx, raf = 0, rockets = [], sparks = [], party = false;
const calmDone = 30000;                               // fireworks run this long after midnight
function open() {
  box = document.createElement("div");
  box.id = "holiday-countdown-finish";
  box.style.cssText = "position:fixed;inset:0;z-index:9500;pointer-events:none;overflow:hidden;background:rgba(4,7,16,.82);opacity:0;transition:opacity .8s;display:flex;align-items:center;justify-content:center";
  cv = document.createElement("canvas"); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  const t = document.createElement("div"); t.className = "t";
  t.style.cssText = "position:relative;text-align:center;font-family:Outfit,Roboto,sans-serif;font-weight:800;color:#ffd27a;font-variant-numeric:tabular-nums;line-height:1;text-shadow:0 4px 40px rgba(0,0,0,.6)";
  box.append(cv, t); document.body.append(box);
  const d = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; cx = cv.getContext("2d"); cx.scale(d, d);
  requestAnimationFrame(() => { if (box) box.style.opacity = 1; });
}
function close() {
  if (!box) return;
  const b = box; box = null; shown = null; party = false; cancelAnimationFrame(raf); raf = 0; rockets = []; sparks = [];
  b.style.opacity = 0; setTimeout(() => b.remove(), 900);
}
function say(text, size) {
  if (shown === text) return;
  shown = text;
  const t = box.querySelector(".t"); t.textContent = text; t.style.fontSize = size;
  t.animate([{ transform: "scale(1.5)", opacity: 0 }, { transform: "scale(1)", opacity: 1, offset: 0.25 }, { transform: "scale(1)", opacity: 1 }], { duration: 700, easing: "cubic-bezier(.2,.9,.3,1)" });
}
const COLORS = ["#ffd27a", "#7ec8ff", "#8ff0b5", "#c9a6ff", "#ff9f5a", "#ffffff"];
function burst(x, y) {
  const c = COLORS[Math.floor(Math.random() * COLORS.length)], c2 = COLORS[Math.floor(Math.random() * COLORS.length)], n = 90, p = 170 + Math.random() * 170;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.283, v = p * Math.sqrt(0.15 + Math.random() * 0.85), l = 1.2 + Math.random() * 1.1;
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l, m: l, c: Math.random() < 0.75 ? c : c2 });
  }
}
let last = 0, next = 0;
function frame(t) {
  if (!box) return;
  raf = requestAnimationFrame(frame);
  const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016), W = innerWidth, H = innerHeight; last = t;
  cx.globalCompositeOperation = "destination-out"; cx.globalAlpha = 1; cx.fillStyle = `rgba(0,0,0,${1 - Math.pow(0.0025, dt)})`; cx.fillRect(0, 0, W, H);
  cx.globalCompositeOperation = "lighter";
  if (party && t > next) { rockets.push({ x: W * (0.1 + Math.random() * 0.8), y: H, vy: -H * (0.75 + Math.random() * 0.3), top: H * (0.12 + Math.random() * 0.33) }); next = t + 280 + Math.random() * 520; }
  rockets = rockets.filter((r) => {
    const oy = r.y; r.y += r.vy * dt;
    cx.strokeStyle = "#ffe9c2"; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(r.x, oy); cx.lineTo(r.x, r.y); cx.stroke();
    if (r.y <= r.top) { burst(r.x, r.y); return false; } return true;
  });
  cx.lineCap = "round";
  sparks = sparks.filter((s) => {
    const ox = s.x, oy = s.y; s.vx *= 1 - 1.5 * dt; s.vy = s.vy * (1 - 1.5 * dt) + 95 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.l -= dt;
    if (s.l <= 0) return false;
    cx.globalAlpha = Math.min(1, s.l / s.m * 1.4); cx.strokeStyle = s.c; cx.lineWidth = 2.6; cx.beginPath(); cx.moveTo(ox, oy); cx.lineTo(s.x, s.y); cx.stroke(); return true;
  });
  cx.globalAlpha = 1;
}
setInterval(() => {
  const x = finish === "off" || (finish === "card" && !cards.size) ? { mode: "none" } : info();
  const s = x.mode === "clock" ? Math.ceil(x.left / 1000) : 99;
  if (s >= 1 && s <= 10) { if (!box) open(); say(String(s), "min(62vh,52vw)"); }
  else if (x.mode === "ny_day" && x.since < calmDone && (box || x.since < 5000)) {
    if (!box) open();
    if (!party) { party = true; box.style.background = "rgba(4,7,16,.85)"; last = 0; raf = requestAnimationFrame(frame); }
    say(`Happy New Year!\n${x.year}`, "min(13vh,9vw)"); box.querySelector(".t").style.whiteSpace = "pre-line"; box.querySelector(".t").style.lineHeight = "1.2";
  } else if (box) close();
}, 100);
})();
