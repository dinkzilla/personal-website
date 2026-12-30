import{a as e,c as t,d as n,f as r,i,l as a,n as o,s,t as c,u as l}from"./Bu5CRFag.js";var u=7,d=280,f=28,p=5,m=9*Math.PI/180,h=.35,g=1.4,_=.22,v=.34,y=3,b=.1,x=`
attribute vec2 position;
void main() {
	gl_Position = vec4(position, 0.0, 1.0);
}`,S=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#define N ${u}
uniform sampler2D page;
uniform vec2 size;
uniform float ratio;
uniform vec4 lines[N]; // start.xy, direction.xy
uniform vec3 marks[N]; // half width, length painted so far, seed

float hash(float n) {
	return fract(sin(n) * 43758.5453);
}

float noise(float x) {
	float i = floor(x);
	float f = fract(x);
	f = f * f * (3.0 - 2.0 * f);
	return mix(hash(i), hash(i + 1.0), f);
}

void main() {
	vec2 p = vec2(gl_FragCoord.x / ratio, size.y - gl_FragCoord.y / ratio);

	// How much of this pixel has been painted over, by any stroke.
	float painted = 0.0;
	for (int i = 0; i < N; i++) {
		vec2 dir = lines[i].zw;
		vec2 d = p - lines[i].xy;
		float along = dot(d, dir);
		float across = dot(d, vec2(-dir.y, dir.x));
		// Each side of the band wanders in and out a little, the way a roller's edge does.
		float side = marks[i].z + sign(across) * 31.7;
		float edge = marks[i].x
			- ${p.toFixed(1)} * (0.6 * noise(along * 0.035 + side) + 0.4 * noise(along * 0.3 + side));
		float covered = clamp(edge - abs(across) + 0.5, 0.0, 1.0)
			* clamp(marks[i].y - along + 0.5, 0.0, 1.0);
		painted = max(painted, covered);
	}

	// Premultiplied: painted pixels are clear, so the page underneath shows through.
	gl_FragColor = vec4(texture2D(page, p / size).rgb, 1.0) * (1.0 - painted);
}`;function C(e,t){let n=Math.max(1,Math.min(3,Math.round((e/d-1)/2))),r=2*n+1,i=(e-f)/r,a=Math.min(Math.tan(m),h*i/(t/2)),o=t/2*a,s=i/2+o+f/2+p,c=s*a+8,l=Math.random()<.5?1:-1,u=[];for(let o=0;o<r;o++){let r=o-n,s=(o%2==0?l:-l)*a*(.5+.5*Math.random()),d=Math.hypot(s,1),f=-s/d,p=-1/d,m=(t+2*c)*d;u.push({x:e/2+r*i-f*m/2,y:t/2-p*m/2,dx:f,dy:p,length:m,seed:Math.random()*100})}return{strokes:u,halfWidth:s}}var w,T=!1;function E(){if(T)throw Error(`WebGL unavailable`);if(!w||w.gl.isContextLost())try{w=t({alpha:!0,antialias:!1,depth:!1},x,S,[`size`,`ratio`,`lines`,`marks`],[`position`])}catch(e){throw T=!0,e}return w}var D;function O(){r();try{e(E().canvas)}catch{}}async function k(e){let{width:t,height:r,ratio:c}=n(),d=e?i(e.canvas,e.width,e.height,t,r,c):await o(t,r,c);D?.();let f=E(),{canvas:p,gl:m}=f;s(p,t,r,c);let h=[],x=e=>f.uniform[e];m.uniform2f(x(`size`),t,r),m.uniform1f(x(`ratio`),p.height/r);let S=m.createBuffer();h.push(S),m.bindBuffer(m.ARRAY_BUFFER,S),m.bufferData(m.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),m.STATIC_DRAW);let w=f.attribute.position;m.enableVertexAttribArray(w),m.vertexAttribPointer(w,2,m.FLOAT,!1,0,0),h.push(l(m,d)),m.viewport(0,0,p.width,p.height),m.clearColor(0,0,0,0);let{strokes:T,halfWidth:O}=C(t,r),k=Math.max(_,Math.min(v,g/T.length)),A=new Float32Array(28),j=new Float32Array(21);T.forEach((e,t)=>{A.set([e.x,e.y,e.dx,e.dy],t*4),j.set([O,-1e4,e.seed],t*3)});for(let e=T.length;e<u;e++)A.set([0,0,0,1],e*4),j.set([0,-1e4,0],e*3);m.uniform4fv(x(`lines`),A);let M=x(`marks`);function N(e){let t=Math.floor(e/k);T.forEach((n,r)=>{let i=-1e4;if(r<t)i=n.length;else if(r===t){let r=e/k-t;i=n.length*(.4*r+.6*r*r*(3-2*r))}j[r*3+1]=i}),m.uniform3fv(M,j),m.clear(m.COLOR_BUFFER_BIT),m.drawArrays(m.TRIANGLE_STRIP,0,4)}let P=!1,F=0;function I(){P||(P=!0,cancelAnimationFrame(F),D===I&&(D=void 0),a(f,h))}return D=I,N(-1),document.body.append(p),()=>{if(P)return;let e,t=0,n=0,r=i=>{let a=n++<y?1/30:b;if(t+=Math.min((i-(e??i))/1e3,a),e=i,t>=T.length*k)return I();N(t),F=requestAnimationFrame(r)};F=requestAnimationFrame(r)}}export{c as canRoll,k as prepare,O as warm};