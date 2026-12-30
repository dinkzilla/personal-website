import{a as e,c as t,d as n,f as r,l as i,n as a,o,r as s,s as c,t as l,u}from"./Bu5CRFag.js";var d=26,f=14,p=40,m=1/120,h=4,g=.996,_=.32,v=4,y=3,b=.1,x=`
attribute vec3 position;
attribute vec3 normal;
attribute vec2 uv;
uniform vec2 size;
uniform float eye;
varying vec2 vUv;
varying vec3 vNormal;
void main() {
	// Positions are in CSS pixels, y down, z towards the viewer. The camera sits \`eye\` pixels in
	// front of the viewport's centre, so a flat sheet at z = 0 lands exactly on the page.
	float w = (eye - position.z) / eye;
	vec2 p = (position.xy - size * 0.5) / (size * 0.5);
	gl_Position = vec4(p.x, -p.y, -position.z / (2.0 * eye) * w, w);
	vUv = uv;
	vNormal = normal;
}`,S=`
precision mediump float;
uniform sampler2D page;
varying vec2 vUv;
varying vec3 vNormal;
void main() {
	vec3 n = normalize(vNormal);
	// Exactly 1.0 for a flat sheet facing the viewer, so the first frame matches the page.
	float shade = 1.0 - 0.75 * (1.0 - abs(n.z)) - 0.5 * (n.x * 0.4 + n.y * 0.6) * sign(n.z);
	shade = clamp(shade, 0.25, 1.2);
	// The back of the cloth shows the print faintly, like light through fabric.
	if (n.z < 0.0) shade *= 0.3;
	gl_FragColor = vec4(texture2D(page, vUv).rgb * shade, 1.0);
}`,C,w=!1;function T(){if(w)throw Error(`WebGL unavailable`);if(!C||C.gl.isContextLost())try{C=t({alpha:!0,antialias:!0},x,S,[`size`,`eye`],[`position`,`normal`,`uv`])}catch(e){throw w=!0,e}return C}var E;function D(){r();try{e(T().canvas)}catch{}}async function O(e=0){let{width:t,height:r,ratio:o}=n(),s=await a(t,r,o);E?.();let l=T(),{canvas:x,gl:S}=l;c(x,t,r,o);let C=[],w=Math.max(f,Math.min(p,Math.round(t/d))),D=Math.max(12,Math.min(64,Math.round(w*r/t))),O=w+1,k=D+1,A=O*k,j=new Float32Array(A*3),M=new Float32Array(A*3),N=new Float32Array(A*3),P=new Float32Array(A*2);for(let e=0;e<k;e++)for(let n=0;n<O;n++){let i=e*O+n;j[i*3]=n/w*t,j[i*3+1]=e/D*r,N[i*3+2]=1,P[i*2]=n/w,P[i*2+1]=e/D}M.set(j);let F=[],I=[],L=(e,t)=>{F.push(e,t),I.push(Math.hypot(j[e*3]-j[t*3],j[e*3+1]-j[t*3+1]))},R=[];for(let e=0;e<k;e++)for(let t=0;t<O;t++){let n=e*O+t;t<w&&L(n,n+1),e<D&&L(n,n+O),t<w&&e<D&&(L(n,n+O+1),L(n+1,n+O),R.push(n,n+O,n+1,n+1,n+O,n+O+1))}let z=e>t/2,B=new Float32Array(O);for(let e=0;e<O;e++)B[e]=(z?w-e:e)/w*_;let V=Math.max(t,r)*1.6;S.uniform2f(l.uniform.size,t,r),S.uniform1f(l.uniform.eye,V);let H=(e,t,n,r)=>{let i=S.createBuffer();C.push(i),S.bindBuffer(S.ARRAY_BUFFER,i),S.bufferData(S.ARRAY_BUFFER,t,r);let a=l.attribute[e];return S.enableVertexAttribArray(a),S.vertexAttribPointer(a,n,S.FLOAT,!1,0,0),i};H(`uv`,P,2,S.STATIC_DRAW);let U=H(`normal`,N,3,S.DYNAMIC_DRAW),W=H(`position`,j,3,S.DYNAMIC_DRAW),G=S.createBuffer();C.push(G),S.bindBuffer(S.ELEMENT_ARRAY_BUFFER,G),S.bufferData(S.ELEMENT_ARRAY_BUFFER,new Uint16Array(R),S.STATIC_DRAW),C.push(u(S,s)),S.viewport(0,0,x.width,x.height),S.enable(S.DEPTH_TEST),S.clearColor(0,0,0,0);function K(){for(let e=0;e<k;e++)for(let t=0;t<O;t++){let n=(e*O+Math.max(t-1,0))*3,r=(e*O+Math.min(t+1,w))*3,i=(Math.max(e-1,0)*O+t)*3,a=(Math.min(e+1,D)*O+t)*3,o=j[r]-j[n],s=j[r+1]-j[n+1],c=j[r+2]-j[n+2],l=j[a]-j[i],u=j[a+1]-j[i+1],d=j[a+2]-j[i+2],f=(e*O+t)*3;N[f]=s*d-c*u,N[f+1]=c*l-o*d,N[f+2]=o*u-s*l}}function q(){K(),S.bindBuffer(S.ARRAY_BUFFER,U),S.bufferSubData(S.ARRAY_BUFFER,0,N),S.bindBuffer(S.ARRAY_BUFFER,W),S.bufferSubData(S.ARRAY_BUFFER,0,j),S.clear(S.COLOR_BUFFER_BIT|S.DEPTH_BUFFER_BIT),S.drawElements(S.TRIANGLES,R.length,S.UNSIGNED_SHORT,0)}let J=r*3.2,ee=J*.9,Y=V*.45;function te(e){let t=m*m;for(let n=0;n<A;n++){let r=n%O;if(n<O&&e<B[r])continue;let i=n*3,a=i+1,o=i+2,s=ee*Math.sin(j[i]*.011+e*5.3)*Math.cos(j[a]*.008-e*3.7),c=(j[i]-M[i])*g,l=(j[a]-M[a])*g,u=(j[o]-M[o])*g;M[i]=j[i],M[a]=j[a],M[o]=j[o],j[i]+=c,j[a]+=l+J*t,j[o]=Math.max(-Y,Math.min(Y,j[o]+u+s*t))}for(let t=0;t<h;t++)for(let t=0;t<I.length;t++){let n=F[t*2],r=F[t*2+1],i=n*3,a=r*3,o=j[a]-j[i],s=j[a+1]-j[i+1],c=j[a+2]-j[i+2],l=Math.sqrt(o*o+s*s+c*c)||1,u=n<O&&e<B[n%O],d=r<O&&e<B[r%O];if(u&&d)continue;let f=u||d?1:.5,p=(l-I[t])/l*f;u||(j[i]+=o*p,j[i+1]+=s*p,j[i+2]+=c*p),d||(j[a]-=o*p,j[a+1]-=s*p,j[a+2]-=c*p)}}function ne(){for(let e=0;e<A;e++)if(j[e*3+1]<r*1.35)return!1;return!0}let X=!1,Z=0,Q=()=>{};function $(){X||(X=!0,cancelAnimationFrame(Z),E===$&&(E=void 0),i(l,C),Q())}return E=$,q(),document.body.append(x),()=>{if(X)return Promise.resolve();let e=new Promise(e=>Q=e),t=0,n,r=0,i=0,a=e=>{let o=i++<y?1/30:b;for(r+=Math.min((e-(n??e))/1e3,o),n=e;t+m<=r;)te(t),t+=m;q(),r>v||ne()?$():Z=requestAnimationFrame(a)};return Z=requestAnimationFrame(a),e}}export{s as ahead,l as canDrop,o as forget,O as prepare,D as warm};