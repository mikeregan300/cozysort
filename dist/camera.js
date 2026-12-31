// Camera in room coordinates; the UI and collection goals stay fixed outside the SVG.
export const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
export function viewport(room,pixelWidth,pixelHeight){
 const width=Math.min(room.width,390),height=Math.min(room.height,width*Math.max(1,pixelHeight)/Math.max(1,pixelWidth));
 return {width,height};
}
export function clampCamera(room,view,x,y){
 return {x:clamp(x,0,Math.max(0,room.width-view.width)),y:clamp(y,0,Math.max(0,room.height-view.height))};
}
export function centerOn(room,view,x,y){return clampCamera(room,view,x-view.width/2,y-view.height/2);}
export function dragCamera(room,view,start,dx,dy,pixelWidth,pixelHeight){
 return clampCamera(room,view,start.x-dx*view.width/Math.max(1,pixelWidth),start.y-dy*view.height/Math.max(1,pixelHeight));
}
export function visibleInCamera(piece,camera,view){return piece.x>=camera.x&&piece.x<=camera.x+view.width&&piece.y>=camera.y&&piece.y<=camera.y+view.height;}
