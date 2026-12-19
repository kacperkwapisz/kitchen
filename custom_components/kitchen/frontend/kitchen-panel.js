var h0=Object.defineProperty;var f0=Object.getOwnPropertyDescriptor;var s=(V,H,C,L)=>{for(var r=L>1?void 0:L?f0(H,C):H,e=V.length-1,M;e>=0;e--)(M=V[e])&&(r=(L?M(H,C,r):M(r))||r);return L&&r&&h0(H,C,r),r};var a2=globalThis,A2=a2.ShadowRoot&&(a2.ShadyCSS===void 0||a2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,_2=Symbol(),S5=new WeakMap,j1=class{constructor(H,C,L){if(this._$cssResult$=!0,L!==_2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(A2&&H===void 0){let L=C!==void 0&&C.length===1;L&&(H=S5.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),L&&S5.set(C,H))}return H}toString(){return this.cssText}},n2=V=>new j1(typeof V=="string"?V:V+"",void 0,_2),w=(V,...H)=>{let C=V.length===1?V[0]:H.reduce((L,r,e)=>L+(M=>{if(M._$cssResult$===!0)return M.cssText;if(typeof M=="number")return M;throw Error("Value passed to 'css' function must be a 'css' function result: "+M+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+V[e+1],V[0]);return new j1(C,V,_2)},h5=(V,H)=>{if(A2)V.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let L=document.createElement("style"),r=a2.litNonce;r!==void 0&&L.setAttribute("nonce",r),L.textContent=C.cssText,V.appendChild(L)}},D2=A2?V=>V:V=>V instanceof CSSStyleSheet?(H=>{let C="";for(let L of H.cssRules)C+=L.cssText;return n2(C)})(V):V;var{is:g0,defineProperty:O0,getOwnPropertyDescriptor:k0,getOwnPropertyNames:y0,getOwnPropertySymbols:b0,getPrototypeOf:w0}=Object,d2=globalThis,f5=d2.trustedTypes,P0=f5?f5.emptyScript:"",T0=d2.reactiveElementPolyfillSupport,K1=(V,H)=>V,X1={toAttribute(V,H){switch(H){case Boolean:V=V?P0:null;break;case Object:case Array:V=V==null?V:JSON.stringify(V)}return V},fromAttribute(V,H){let C=V;switch(H){case Boolean:C=V!==null;break;case Number:C=V===null?null:Number(V);break;case Object:case Array:try{C=JSON.parse(V)}catch{C=null}}return C}},p2=(V,H)=>!g0(V,H),g5={attribute:!0,type:String,converter:X1,reflect:!1,useDefault:!1,hasChanged:p2};Symbol.metadata??=Symbol("metadata"),d2.litPropertyMetadata??=new WeakMap;var m1=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=g5){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let L=Symbol(),r=this.getPropertyDescriptor(H,L,C);r!==void 0&&O0(this.prototype,H,r)}}static getPropertyDescriptor(H,C,L){let{get:r,set:e}=k0(this.prototype,H)??{get(){return this[C]},set(M){this[C]=M}};return{get:r,set(M){let t=r?.call(this);e?.call(this,M),this.requestUpdate(H,t,L)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??g5}static _$Ei(){if(this.hasOwnProperty(K1("elementProperties")))return;let H=w0(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(K1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(K1("properties"))){let C=this.properties,L=[...y0(C),...b0(C)];for(let r of L)this.createProperty(r,C[r])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[L,r]of C)this.elementProperties.set(L,r)}this._$Eh=new Map;for(let[C,L]of this.elementProperties){let r=this._$Eu(C,L);r!==void 0&&this._$Eh.set(r,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let L=new Set(H.flat(1/0).reverse());for(let r of L)C.unshift(D2(r))}else H!==void 0&&C.push(D2(H));return C}static _$Eu(H,C){let L=C.attribute;return L===!1?void 0:typeof L=="string"?L:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let L of C.keys())this.hasOwnProperty(L)&&(H.set(L,this[L]),delete this[L]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return h5(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,L){this._$AK(H,L)}_$ET(H,C){let L=this.constructor.elementProperties.get(H),r=this.constructor._$Eu(H,L);if(r!==void 0&&L.reflect===!0){let e=(L.converter?.toAttribute!==void 0?L.converter:X1).toAttribute(C,L.type);this._$Em=H,e==null?this.removeAttribute(r):this.setAttribute(r,e),this._$Em=null}}_$AK(H,C){let L=this.constructor,r=L._$Eh.get(H);if(r!==void 0&&this._$Em!==r){let e=L.getPropertyOptions(r),M=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:X1;this._$Em=r;let t=M.fromAttribute(C,e.type);this[r]=t??this._$Ej?.get(r)??t,this._$Em=null}}requestUpdate(H,C,L,r=!1,e){if(H!==void 0){let M=this.constructor;if(r===!1&&(e=this[H]),L??=M.getPropertyOptions(H),!((L.hasChanged??p2)(e,C)||L.useDefault&&L.reflect&&e===this._$Ej?.get(H)&&!this.hasAttribute(M._$Eu(H,L))))return;this.C(H,C,L)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:L,reflect:r,wrapped:e},M){L&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,M??C??this[H]),e!==!0||M!==void 0)||(this._$AL.has(H)||(this.hasUpdated||L||(C=void 0),this._$AL.set(H,C)),r===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,e]of this._$Ep)this[r]=e;this._$Ep=void 0}let L=this.constructor.elementProperties;if(L.size>0)for(let[r,e]of L){let{wrapped:M}=e,t=this[r];M!==!0||this._$AL.has(r)||t===void 0||this.C(r,void 0,e,t)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(L=>L.hostUpdate?.()),this.update(C)):this._$EM()}catch(L){throw H=!1,this._$EM(),L}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};m1.elementStyles=[],m1.shadowRootOptions={mode:"open"},m1[K1("elementProperties")]=new Map,m1[K1("finalized")]=new Map,T0?.({ReactiveElement:m1}),(d2.reactiveElementVersions??=[]).push("2.1.2");var N2=globalThis,O5=V=>V,m2=N2.trustedTypes,k5=m2?m2.createPolicy("lit-html",{createHTML:V=>V}):void 0,$2="$lit$",l1=`lit$${Math.random().toFixed(9).slice(2)}$`,U2="?"+l1,B0=`<${U2}>`,O1=document,J1=()=>O1.createComment(""),C2=V=>V===null||typeof V!="object"&&typeof V!="function",W2=Array.isArray,B5=V=>W2(V)||typeof V?.[Symbol.iterator]=="function",I2=`[ 	
\f\r]`,Y1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,y5=/-->/g,b5=/>/g,f1=RegExp(`>|${I2}(?:([^\\s"'>=/]+)(${I2}*=${I2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),w5=/'/g,P5=/"/g,E5=/^(?:script|style|textarea|title)$/i,G2=V=>(H,...C)=>({_$litType$:V,strings:H,values:C}),p=G2(1),g9=G2(2),O9=G2(3),v1=Symbol.for("lit-noChange"),l=Symbol.for("lit-nothing"),T5=new WeakMap,g1=O1.createTreeWalker(O1,129);function R5(V,H){if(!W2(V)||!V.hasOwnProperty("raw"))throw Error("invalid template strings array");return k5!==void 0?k5.createHTML(H):H}var F5=(V,H)=>{let C=V.length-1,L=[],r,e=H===2?"<svg>":H===3?"<math>":"",M=Y1;for(let t=0;t<C;t++){let i=V[t],o,n,a=-1,A=0;for(;A<i.length&&(M.lastIndex=A,n=M.exec(i),n!==null);)A=M.lastIndex,M===Y1?n[1]==="!--"?M=y5:n[1]!==void 0?M=b5:n[2]!==void 0?(E5.test(n[2])&&(r=RegExp("</"+n[2],"g")),M=f1):n[3]!==void 0&&(M=f1):M===f1?n[0]===">"?(M=r??Y1,a=-1):n[1]===void 0?a=-2:(a=M.lastIndex-n[2].length,o=n[1],M=n[3]===void 0?f1:n[3]==='"'?P5:w5):M===P5||M===w5?M=f1:M===y5||M===b5?M=Y1:(M=f1,r=void 0);let d=M===f1&&V[t+1].startsWith("/>")?" ":"";e+=M===Y1?i+B0:a>=0?(L.push(o),i.slice(0,a)+$2+i.slice(a)+l1+d):i+l1+(a===-2?t:d)}return[R5(V,e+(V[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),L]},H2=class V{constructor({strings:H,_$litType$:C},L){let r;this.parts=[];let e=0,M=0,t=H.length-1,i=this.parts,[o,n]=F5(H,C);if(this.el=V.createElement(o,L),g1.currentNode=this.el.content,C===2||C===3){let a=this.el.content.firstChild;a.replaceWith(...a.childNodes)}for(;(r=g1.nextNode())!==null&&i.length<t;){if(r.nodeType===1){if(r.hasAttributes())for(let a of r.getAttributeNames())if(a.endsWith($2)){let A=n[M++],d=r.getAttribute(a).split(l1),m=/([.?@])?(.*)/.exec(A);i.push({type:1,index:e,name:m[2],strings:d,ctor:m[1]==="."?v2:m[1]==="?"?s2:m[1]==="@"?x2:y1}),r.removeAttribute(a)}else a.startsWith(l1)&&(i.push({type:6,index:e}),r.removeAttribute(a));if(E5.test(r.tagName)){let a=r.textContent.split(l1),A=a.length-1;if(A>0){r.textContent=m2?m2.emptyScript:"";for(let d=0;d<A;d++)r.append(a[d],J1()),g1.nextNode(),i.push({type:2,index:++e});r.append(a[A],J1())}}}else if(r.nodeType===8)if(r.data===U2)i.push({type:2,index:e});else{let a=-1;for(;(a=r.data.indexOf(l1,a+1))!==-1;)i.push({type:7,index:e}),a+=l1.length-1}e++}}static createElement(H,C){let L=O1.createElement("template");return L.innerHTML=H,L}};function k1(V,H,C=V,L){if(H===v1)return H;let r=L!==void 0?C._$Co?.[L]:C._$Cl,e=C2(H)?void 0:H._$litDirective$;return r?.constructor!==e&&(r?._$AO?.(!1),e===void 0?r=void 0:(r=new e(V),r._$AT(V,C,L)),L!==void 0?(C._$Co??=[])[L]=r:C._$Cl=r),r!==void 0&&(H=k1(V,r._$AS(V,H.values),r,L)),H}var l2=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:L}=this._$AD,r=(H?.creationScope??O1).importNode(C,!0);g1.currentNode=r;let e=g1.nextNode(),M=0,t=0,i=L[0];for(;i!==void 0;){if(M===i.index){let o;i.type===2?o=new F1(e,e.nextSibling,this,H):i.type===1?o=new i.ctor(e,i.name,i.strings,this,H):i.type===6&&(o=new u2(e,this,H)),this._$AV.push(o),i=L[++t]}M!==i?.index&&(e=g1.nextNode(),M++)}return g1.currentNode=O1,r}p(H){let C=0;for(let L of this._$AV)L!==void 0&&(L.strings!==void 0?(L._$AI(H,L,C),C+=L.strings.length-2):L._$AI(H[C])),C++}},F1=class V{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,L,r){this.type=2,this._$AH=l,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=L,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=k1(this,H,C),C2(H)?H===l||H==null||H===""?(this._$AH!==l&&this._$AR(),this._$AH=l):H!==this._$AH&&H!==v1&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):B5(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==l&&C2(this._$AH)?this._$AA.nextSibling.data=H:this.T(O1.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:L}=H,r=typeof L=="number"?this._$AC(H):(L.el===void 0&&(L.el=H2.createElement(R5(L.h,L.h[0]),this.options)),L);if(this._$AH?._$AD===r)this._$AH.p(C);else{let e=new l2(r,this),M=e.u(this.options);e.p(C),this.T(M),this._$AH=e}}_$AC(H){let C=T5.get(H.strings);return C===void 0&&T5.set(H.strings,C=new H2(H)),C}k(H){W2(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,L,r=0;for(let e of H)r===C.length?C.push(L=new V(this.O(J1()),this.O(J1()),this,this.options)):L=C[r],L._$AI(e),r++;r<C.length&&(this._$AR(L&&L._$AB.nextSibling,r),C.length=r)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let L=O5(H).nextSibling;O5(H).remove(),H=L}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},y1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,L,r,e){this.type=1,this._$AH=l,this._$AN=void 0,this.element=H,this.name=C,this._$AM=r,this.options=e,L.length>2||L[0]!==""||L[1]!==""?(this._$AH=Array(L.length-1).fill(new String),this.strings=L):this._$AH=l}_$AI(H,C=this,L,r){let e=this.strings,M=!1;if(e===void 0)H=k1(this,H,C,0),M=!C2(H)||H!==this._$AH&&H!==v1,M&&(this._$AH=H);else{let t=H,i,o;for(H=e[0],i=0;i<e.length-1;i++)o=k1(this,t[L+i],C,i),o===v1&&(o=this._$AH[i]),M||=!C2(o)||o!==this._$AH[i],o===l?H=l:H!==l&&(H+=(o??"")+e[i+1]),this._$AH[i]=o}M&&!r&&this.j(H)}j(H){H===l?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},v2=class extends y1{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===l?void 0:H}},s2=class extends y1{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==l)}},x2=class extends y1{constructor(H,C,L,r,e){super(H,C,L,r,e),this.type=5}_$AI(H,C=this){if((H=k1(this,H,C,0)??l)===v1)return;let L=this._$AH,r=H===l&&L!==l||H.capture!==L.capture||H.once!==L.once||H.passive!==L.passive,e=H!==l&&(L===l||r);r&&this.element.removeEventListener(this.name,this,L),e&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},u2=class{constructor(H,C,L){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=L}get _$AU(){return this._$AM._$AU}_$AI(H){k1(this,H)}},_5={M:$2,P:l1,A:U2,C:1,L:F5,R:l2,D:B5,V:k1,I:F1,H:y1,N:s2,U:x2,B:v2,F:u2},E0=N2.litHtmlPolyfillSupport;E0?.(H2,F1),(N2.litHtmlVersions??=[]).push("3.3.3");var D5=(V,H,C)=>{let L=C?.renderBefore??H,r=L._$litPart$;if(r===void 0){let e=C?.renderBefore??null;L._$litPart$=r=new F1(H.insertBefore(J1(),e),e,void 0,C??{})}return r._$AI(V),r};var z2=globalThis,P=class extends m1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=D5(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return v1}};P._$litElement$=!0,P.finalized=!0,z2.litElementHydrateSupport?.({LitElement:P});var R0=z2.litElementPolyfillSupport;R0?.({LitElement:P});(z2.litElementVersions??=[]).push("4.2.2");var F0={attribute:!0,type:String,converter:X1,reflect:!1,hasChanged:p2},_0=(V=F0,H,C)=>{let{kind:L,metadata:r}=C,e=globalThis.litPropertyMetadata.get(r);if(e===void 0&&globalThis.litPropertyMetadata.set(r,e=new Map),L==="setter"&&((V=Object.create(V)).wrapped=!0),e.set(C.name,V),L==="accessor"){let{name:M}=C;return{set(t){let i=H.get.call(this);H.set.call(this,t),this.requestUpdate(M,i,V,!0,t)},init(t){return t!==void 0&&this.C(M,void 0,V,t),t}}}if(L==="setter"){let{name:M}=C;return function(t){let i=this[M];H.call(this,t),this.requestUpdate(M,i,V,!0,t)}}throw Error("Unsupported decorator location: "+L)};function y(V){return(H,C)=>typeof C=="object"?_0(V,H,C):((L,r,e)=>{let M=r.hasOwnProperty(e);return r.constructor.createProperty(e,L),M?Object.getOwnPropertyDescriptor(r,e):void 0})(V,H,C)}function c(V){return y({...V,state:!0,attribute:!1})}var b1=(V,H,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof H!="object"&&Object.defineProperty(V,H,C),C);function J(V,H){return(C,L,r)=>{let e=M=>M.renderRoot?.querySelector(V)??null;if(H){let{get:M,set:t}=typeof L=="object"?C:r??(()=>{let i=Symbol();return{get(){return this[i]},set(o){this[i]=o}}})();return b1(C,L,{get(){let i=M.call(this);return i===void 0&&(i=e(this),(i!==null||this.hasUpdated)&&t.call(this,i)),i}})}return b1(C,L,{get(){return e(this)}})}}var w1="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var I5="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var P1="M4,6H6V18H4V6M7,6H8V18H7V6M9,6H12V18H9V6M13,6H14V18H13V6M16,6H18V18H16V6M19,6H20V18H19V6M2,4V8H0V4A2,2 0 0,1 2,2H6V4H2M22,2A2,2 0 0,1 24,4V8H22V4H18V2H22M2,16V20H6V22H2A2,2 0 0,1 0,20V16H2M22,20V16H24V20A2,2 0 0,1 22,22H18V20H22Z";var N5="M10 2V4H10.91C10.65 5.79 9 7.5 8 9V13.77C9.32 14.96 9.32 17.04 8 18.23V20C8 21.11 8.9 22 10 22H14C15.11 22 16 21.11 16 20V18.23C14.68 17.04 14.68 14.96 16 13.77V9C15 7.5 13.35 5.79 13.09 4H14V2M12 6.5C12.24 7 13.54 8.5 13.9 8.91L14 9V13C13.35 13.87 13 14.92 13 16C13 17.08 13.35 18.13 14 19V20H10V19C10.65 18.13 11 17.08 11 16C11 14.92 10.65 13.87 10 13V9L10.1 8.91C10.46 8.5 11.76 7 12 6.5Z";var $5="M12,2C17.5,2 22,5.36 22,9.5C22,11.19 21.26,12.75 20,14V22H4V14C2.74,12.75 2,11.19 2,9.5C2,5.36 6.5,2 12,2M18,13.14C19.24,12.17 20,10.89 20,9.5C20,6.46 16.42,4 12,4C7.58,4 4,6.46 4,9.5C4,10.89 4.76,12.17 6,13.14V20H18V13.14M8,18V14H12V18H8Z";var c2="M1.2,4.47L2.5,3.2L20,20.72L18.73,22L16.73,20H4A2,2 0 0,1 2,18V6C2,5.78 2.04,5.57 2.1,5.37L1.2,4.47M7,4L9,2H15L17,4H20A2,2 0 0,1 22,6V18C22,18.6 21.74,19.13 21.32,19.5L16.33,14.5C16.76,13.77 17,12.91 17,12A5,5 0 0,0 12,7C11.09,7 10.23,7.24 9.5,7.67L5.82,4H7M7,12A5,5 0 0,0 12,17C12.5,17 13.03,16.92 13.5,16.77L11.72,15C10.29,14.85 9.15,13.71 9,12.28L7.23,10.5C7.08,10.97 7,11.5 7,12M12,9A3,3 0 0,1 15,12C15,12.35 14.94,12.69 14.83,13L11,9.17C11.31,9.06 11.65,9 12,9Z";var Z2="M20,4H16.83L15,2H9L7.17,4H4A2,2 0 0,0 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6A2,2 0 0,0 20,4M20,18H4V6H8.05L9.88,4H14.12L15.95,6H20V18M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15Z";var U5="M16,10L15.8,11H13.5A0.5,0.5 0 0,0 13,11.5A0.5,0.5 0 0,0 13.5,12H15.6L14.6,17H12.5A0.5,0.5 0 0,0 12,17.5A0.5,0.5 0 0,0 12.5,18H14.4L14,20A2,2 0 0,1 12,22A2,2 0 0,1 10,20L9,15H10.5A0.5,0.5 0 0,0 11,14.5A0.5,0.5 0 0,0 10.5,14H8.8L8,10C8,8.8 8.93,7.77 10.29,7.29L8.9,5.28C8.59,4.82 8.7,4.2 9.16,3.89C9.61,3.57 10.23,3.69 10.55,4.14L11,4.8V3A1,1 0 0,1 12,2A1,1 0 0,1 13,3V5.28L14.5,3.54C14.83,3.12 15.47,3.07 15.89,3.43C16.31,3.78 16.36,4.41 16,4.84L13.87,7.35C15.14,7.85 16,8.85 16,10Z";var W5="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var S2="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var G5="M11 17.5C11 16.67 11.67 16 12.5 16C12.79 16 13.06 16.09 13.29 16.23L20.75 11.93C20.35 11.22 19.9 10.55 19.41 9.9C19.29 9.96 19.15 10 19 10C18.45 10 18 9.55 18 9C18 8.8 18.08 8.62 18.18 8.46C16.45 6.64 14.34 5.2 12 4.25C11.85 5.24 11 6 10 6C8.9 6 8 5.11 8 4C8 3.72 8.06 3.45 8.16 3.21C7.3 3.08 6.41 3 5.5 3C5.33 3 5.17 3 5 3.03V9.05C6.14 9.28 7 10.29 7 11.5S6.14 13.72 5 13.95V21L11 17.54C11 17.53 11 17.5 11 17.5M14 9C15.11 9 16 9.9 16 11S15.11 13 14 13 12 12.11 12 11 12.9 9 14 9M9 16C8.45 16 8 15.55 8 15S8.45 14 9 14 10 14.45 10 15 9.55 16 9 16M9 10C8.45 10 8 9.55 8 9S8.45 8 9 8 10 8.45 10 9 9.55 10 9 10Z";var h2="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var z5="M20.87 10.5C20.6 10 20 10 20 10H18V9C18 8 17 8 17 8H15V7C15 6 14 6 14 6H13V4C13 3 12 3 12 3C7.03 3 3 7.03 3 12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12C21 11.5 20.96 11 20.87 10.5M11.32 18.96C12 18.82 12.5 18.22 12.5 17.5C12.5 16.67 11.83 16 11 16S9.5 16.67 9.5 17.5C9.5 18 9.76 18.47 10.16 18.74C7.54 18.04 5.5 15.81 5.09 13.12C5 12.61 5 12.11 5 11.62C5.07 12.39 5.71 13 6.5 13C7.33 13 8 12.33 8 11.5S7.33 10 6.5 10C5.82 10 5.25 10.46 5.07 11.08C5.47 8 7.91 5.5 11 5.07V6.5C11 7.33 11.67 8 12.5 8H13V8.5C13 9.33 13.67 10 14.5 10H16V10.5C16 11.33 16.67 12 17.5 12H19C19 16.08 15.5 19.36 11.32 18.96M9.5 9C8.67 9 8 8.33 8 7.5S8.67 6 9.5 6 11 6.67 11 7.5 10.33 9 9.5 9M13 12.5C13 13.33 12.33 14 11.5 14S10 13.33 10 12.5 10.67 11 11.5 11 13 11.67 13 12.5M18 14.5C18 15.33 17.33 16 16.5 16S15 15.33 15 14.5 15.67 13 16.5 13 18 13.67 18 14.5Z";var Q5="M18.32,8H5.67L5.23,4H18.77M12,19A3,3 0 0,1 9,16C9,14 12,10.6 12,10.6C12,10.6 15,14 15,16A3,3 0 0,1 12,19M3,2L5,20.23C5.13,21.23 5.97,22 7,22H17C18,22 18.87,21.23 19,20.23L21,2H3Z";var q5="M7 2C5.9 2 5 2.9 5 4V19C5 20.11 5.9 21 7 21V22H9V21H15V22H17V21C18.11 21 19 20.11 19 19V4C19 2.9 18.11 2 17 2H7M7 4H17V7H7V4M7 9H17V12H7V9M7 14H11V19H7V14M13 14H17V19H13V14M8 15V18H10V15H8M14 15V18H16V15H14Z";var V2="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z";var j5="M12 4C14.32 4 17.5 10.7 17.5 14.5C17.5 17.53 15.03 20 12 20S6.5 17.53 6.5 14.5C6.5 10.7 9.68 4 12 4M12 2C7.86 2 4.5 10.36 4.5 14.5C4.5 18.64 7.86 22 12 22S19.5 18.64 19.5 14.5C19.5 10.36 16.14 2 12 2Z";var K5="M12,20L12.76,17C9.5,16.79 6.59,15.4 5.75,13.58C5.66,14.06 5.53,14.5 5.33,14.83C4.67,16 3.33,16 2,16C3.1,16 3.5,14.43 3.5,12.5C3.5,10.57 3.1,9 2,9C3.33,9 4.67,9 5.33,10.17C5.53,10.5 5.66,10.94 5.75,11.42C6.4,10 8.32,8.85 10.66,8.32L9,5C11,5 13,5 14.33,5.67C15.46,6.23 16.11,7.27 16.69,8.38C19.61,9.08 22,10.66 22,12.5C22,14.38 19.5,16 16.5,16.66C15.67,17.76 14.86,18.78 14.17,19.33C13.33,20 12.67,20 12,20M17,11A1,1 0 0,0 16,12A1,1 0 0,0 17,13A1,1 0 0,0 18,12A1,1 0 0,0 17,11Z";var X5="M9,10L6,5H18L15,10H9M18,4H6V2H18V4M9,22V11H15V22H9M12,13A1,1 0 0,0 11,14A1,1 0 0,0 12,15A1,1 0 0,0 13,14A1,1 0 0,0 12,13Z",Y5="M2,5.27L3.28,4L20,20.72L18.73,22L15,18.27V22H9V12.27L2,5.27M18,5L15,10H11.82L6.82,5H18M18,4H6V2H18V4M15,11V13.18L12.82,11H15Z";var J5="M15.71 4C16.54 4 17.33 4.22 18 4.66C19.14 5.4 19.84 6.53 20 7.84C20.11 9.13 19.66 10.4 18.75 11.31C18.05 12 17.16 12.44 16.18 12.54C14.27 12.74 12.59 13.5 11.34 14.77C11.13 14.97 10.9 15 10.77 15C10.65 15 10.42 14.97 10.21 14.77L9.22 13.78C9.04 13.6 9 13.39 9 13.25C9 13 9.11 12.78 9.32 12.57C10.53 11.35 11.27 9.73 11.45 7.87C11.58 6.54 12.29 5.4 13.45 4.65C14.11 4.22 14.89 4 15.71 4M15.71 2C14.54 2 13.37 2.32 12.36 2.97C10.6 4.1 9.63 5.86 9.46 7.68C9.33 9 8.83 10.23 7.91 11.15L7.88 11.18C6.72 12.34 6.72 14.11 7.81 15.19L8.8 16.18C9.35 16.73 10.06 17 10.77 17S12.2 16.73 12.75 16.18C13.72 15.21 15 14.68 16.39 14.53C17.76 14.38 19.1 13.78 20.16 12.73C22.93 9.96 22.57 5.26 19.09 3C18.08 2.33 16.9 2 15.71 2M6.26 19.86C6.53 20.42 6.44 21.1 5.97 21.56C5.39 22.15 4.44 22.15 3.85 21.56C3.58 21.29 3.44 20.94 3.42 20.58C3.06 20.56 2.71 20.42 2.44 20.15C1.85 19.56 1.85 18.61 2.44 18.03C2.9 17.57 3.59 17.47 4.14 17.74L6.62 15.31C6.76 15.5 6.92 15.72 7.1 15.9L8.09 16.89C8.3 17.09 8.5 17.26 8.76 17.41L6.26 19.86Z";var C3="M22,18A4,4 0 0,1 18,22H15A4,4 0 0,1 11,18V16H17.79L20.55,11.23L22.11,12.13L19.87,16H22V18M9,22H2C2,19 2,16 2.33,12.83C2.6,10.3 3.08,7.66 3.6,5H3V3H4L7,3H8V5H7.4C7.92,7.66 8.4,10.3 8.67,12.83C9,16 9,19 9,22Z";var f2="M9,21V22H7V21A2,2 0 0,1 5,19V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V19A2,2 0 0,1 17,21V22H15V21H9M7,4V9H17V4H7M7,19H17V11H7V19M8,12H10V15H8V12M8,6H10V8H8V6Z";var H3="M16 13H15.5C14.8 11.7 14.3 10 13.8 8.3L14.7 9.2C17.4 11.3 19.8 10.9 19.8 10.9S20.5 7.1 17.8 5.1C15.5 3.3 13.4 3.3 12.8 3.4C12.7 2.8 12.7 2.3 12.6 1.9L11.2 2C11.2 5.2 8.5 11.1 7.6 13C5.6 13.2 4 14.9 4 17C4 19.2 5.8 21 8 21C9.1 21 10 20.6 10.7 19.9C10.3 19 10 18 10 17S10.3 15 10.7 14.1C10.3 13.7 9.7 13.4 9.2 13.2C9.9 11.7 11.1 9 11.9 6.4C12.3 8.7 13.1 11.4 14.1 13.5C12.9 14.2 12 15.5 12 17C12 19.2 13.8 21 16 21S20 19.2 20 17 18.2 13 16 13M8 15.5C7.2 15.5 6.5 16.2 6.5 17H5.5C5.5 15.6 6.6 14.5 8 14.5V15.5M16 15.5C15.2 15.5 14.5 16.2 14.5 17H13.5C13.5 15.6 14.6 14.5 16 14.5V15.5Z";var V3="M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3";var L3="M17.5 6.05C17.25 3.22 14.89 1 12 1S6.75 3.22 6.5 6.05C5.09 6.28 4 7.5 4 9C4 10.66 5.34 12 7 12L12 22L17 12C18.66 12 20 10.66 20 9C20 7.5 18.91 6.28 17.5 6.05M12 17.53L8.89 11.31C8.95 11.26 9 11.21 9.08 11.16C9.93 11.69 10.93 12 12 12S14.07 11.69 14.92 11.16C15 11.21 15.05 11.26 15.11 11.31L12 17.53Z";var r3="M4,5A2,2 0 0,0 2,7V17A2,2 0 0,0 4,19H20A2,2 0 0,0 22,17V7A2,2 0 0,0 20,5H4M4,7H20V17H4V7M5,8V10H7V8H5M8,8V10H10V8H8M11,8V10H13V8H11M14,8V10H16V8H14M17,8V10H19V8H17M5,11V13H7V11H5M8,11V13H10V11H8M11,11V13H13V11H11M14,11V13H16V11H14M17,11V13H19V11H17M8,14V16H16V14H8Z";var e3="M12,17C10.89,17 10,16.1 10,15C10,13.89 10.89,13 12,13A2,2 0 0,1 14,15A2,2 0 0,1 12,17M18,20V10H6V20H18M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V10C4,8.89 4.89,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var M3="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z";var t3="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var _1="M19,13H5V11H19V13Z";var i3="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M7,13H17V11H7";var Q2="M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z",o3="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L10.11,5.22L16,8.61L17.96,7.5L12,4.15M6.04,7.5L12,10.85L13.96,9.75L8.08,6.35L6.04,7.5M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z";var a3="M4 16.5V8H3V7H4V6H3V5H4V4H3V3H9C9.5 3.03 9.95 3.24 10.34 3.63S10.95 4.5 11 5H21V6H11C10.95 6.53 10.73 7 10.34 7.43S9.5 8.05 9 8H7V15.05C7.05 15.05 7.13 15.04 7.24 15S7.44 15 7.5 15C8.06 15 8.7 15.14 9.42 15.42C9.83 14.5 10.53 13.68 11.53 13S13.53 12 14.53 12C16.06 12 17.36 12.53 18.42 13.59S20 15.95 20 17.5C20 17.55 20 17.64 20 17.77S19.97 17.97 19.97 18H3.14C3.27 17.5 3.55 17 4 16.5M6 15.23V8H5V15.7C5.5 15.45 5.81 15.3 6 15.23M9 7V6H7V7H9M9 4H7V5H9V4M5 4V5H6V4H5M5 6V7H6V6H5M2 19H22L20 21H4L2 19Z";var A3="M12 23C11.53 23 11.07 22.95 10.61 22.85C7.1 22.1 4.87 18.64 5.62 15.13C5.87 13.95 6.45 12.87 7.28 12C7.62 11.64 7.62 11.08 7.28 10.72C5.2 8.14 5.6 4.36 8.18 2.28S14.54.607 16.62 3.19C18.39 5.38 18.39 8.5 16.62 10.72C16.33 11.13 16.37 11.7 16.72 12.06C19.17 14.68 19.04 18.8 16.41 21.25C15.22 22.37 13.64 23 12 23M12 3C11.09 3 10.2 3.31 9.5 3.89C8.55 4.65 8 5.79 8 7C8 7.91 8.31 8.79 8.88 9.5C9.84 10.64 9.77 12.33 8.73 13.41C7.03 15.22 7.13 18.07 8.94 19.77S13.6 21.38 15.3 19.56C16.92 17.83 16.92 15.14 15.3 13.41C14.23 12.32 14.15 10.6 15.12 9.41C16.5 7.69 16.22 5.17 14.5 3.79C14 3.41 13.47 3.14 12.88 3C12.59 3 12.29 3 12 3M12 6C12 6.55 12.45 7 13 7S14 6.55 14 6 13.55 5 13 5 12 5.45 12 6M14 19C14.55 19 15 18.55 15 18S14.55 17 14 17 13 17.45 13 18 13.45 19 14 19M13 16C13.55 16 14 15.55 14 15S13.55 14 13 14 12 14.45 12 15 12.45 16 13 16M11 18C11.55 18 12 17.55 12 17S11.55 16 11 16 10 16.45 10 17 10.45 18 11 18Z";var n3="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z";var T1="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var d3="M19 5.3C20.2 5.8 21 7.1 21 8.5C21 15.4 15.4 21 8.5 21C7.1 21 5.9 20.2 5.3 19L3 20.5V14.5L5.3 16C5.9 14.8 7.1 14 8.5 14C11.5 14 14 11.5 14 8.5C14 7.1 14.8 5.9 16 5.3L14.5 3H20.5L19 5.3Z";var p3="M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z";var F=V=>typeof V=="object"&&V&&"code"in V?String(V.code):void 0,Q=(V,H)=>V.connection.sendMessagePromise(H),l3=(V,H)=>V.connection.subscribeMessage(H,{type:"kitchen/subscribe"}),g2=(V,H=50,C)=>Q(V,{type:"kitchen/history",limit:H,...C?{before:C}:{}}),v3=(V,H)=>Q(V,{type:"kitchen/lookup",barcode:H}),s3=(V,H,C)=>Q(V,{type:"kitchen/suggest_expiry",..."productId"in H?{product_id:H.productId}:{category:H.category},location:C}),x3=(V,H)=>{let C={type:"kitchen/add"};for(let[L,r]of Object.entries(H))r!=null&&(C[L]=r);return Q(V,C)},L2=(V,H,C)=>Q(V,{type:"kitchen/update_product",product_id:H,...C}),D1=(V,H,C)=>Q(V,{type:"kitchen/set_photo",product_id:H,image:C}),u3=(V,H)=>Q(V,{type:"kitchen/delete_product",product_id:H}),B1=(V,H,C)=>Q(V,{type:"kitchen/consume",package_id:H,...C!==void 0?{amount:C}:{}}),c3=(V,H)=>Q(V,{type:"kitchen/discard",package_id:H}),Z3=(V,H,C)=>Q(V,{type:"kitchen/move",package_id:H,location:C}),S3=(V,H,C)=>Q(V,{type:"kitchen/open",package_id:H,...C?{on:C}:{}}),O2=(V,H,C)=>Q(V,{type:"kitchen/edit",package_id:H,...C}),I1=(V,H)=>Q(V,{type:"kitchen/undo",event_id:H}),q2=(V,H,C)=>Q(V,{type:"kitchen/read_date",image:H,...C?{product_name:C}:{}}),h3=async(V,H)=>{let C=new Set(H.map(r=>r.id)),{events:L}=await g2(V,Math.max(10,H.length*2));return L.filter(r=>r.type==="added"&&C.has(r.package_id)).map(r=>r.id)},m3,f3=V=>(m3??=q2(V,"").then(()=>!0,H=>F(H)!=="not_configured"&&F(H)!=="unknown_command"),m3);var g3={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},O3=V=>(...H)=>({_$litDirective$:V,values:H}),k2=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,L){this._$Ct=H,this._$AM=C,this._$Ci=L}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}};var{I:D0}=_5,k3=V=>V;var y3=()=>document.createComment(""),N1=(V,H,C)=>{let L=V._$AA.parentNode,r=H===void 0?V._$AB:H._$AA;if(C===void 0){let e=L.insertBefore(y3(),r),M=L.insertBefore(y3(),r);C=new D0(e,M,V,V.options)}else{let e=C._$AB.nextSibling,M=C._$AM,t=M!==V;if(t){let i;C._$AQ?.(V),C._$AM=V,C._$AP!==void 0&&(i=V._$AU)!==M._$AU&&C._$AP(i)}if(e!==r||t){let i=C._$AA;for(;i!==e;){let o=k3(i).nextSibling;k3(L).insertBefore(i,r),i=o}}}return C},Z1=(V,H,C=V)=>(V._$AI(H,C),V),I0={},b3=(V,H=I0)=>V._$AH=H,w3=V=>V._$AH,y2=V=>{V._$AR(),V._$AA.remove()};var P3=(V,H,C)=>{let L=new Map;for(let r=H;r<=C;r++)L.set(V[r],r);return L},T3=O3(class extends k2{constructor(V){if(super(V),V.type!==g3.CHILD)throw Error("repeat() can only be used in text expressions")}dt(V,H,C){let L;C===void 0?C=H:H!==void 0&&(L=H);let r=[],e=[],M=0;for(let t of V)r[M]=L?L(t,M):M,e[M]=C(t,M),M++;return{values:e,keys:r}}render(V,H,C){return this.dt(V,H,C).values}update(V,[H,C,L]){let r=w3(V),{values:e,keys:M}=this.dt(H,C,L);if(!Array.isArray(r))return this.ut=M,e;let t=this.ut??=[],i=[],o,n,a=0,A=r.length-1,d=0,m=e.length-1;for(;a<=A&&d<=m;)if(r[a]===null)a++;else if(r[A]===null)A--;else if(t[a]===M[d])i[d]=Z1(r[a],e[d]),a++,d++;else if(t[A]===M[m])i[m]=Z1(r[A],e[m]),A--,m--;else if(t[a]===M[m])i[m]=Z1(r[a],e[m]),N1(V,i[m+1],r[a]),a++,m--;else if(t[A]===M[d])i[d]=Z1(r[A],e[d]),N1(V,r[a],r[A]),A--,d++;else if(o===void 0&&(o=P3(M,d,m),n=P3(t,a,A)),o.has(t[a]))if(o.has(t[A])){let v=n.get(M[d]),x=v!==void 0?r[v]:null;if(x===null){let g=N1(V,r[a]);Z1(g,e[d]),i[d]=g}else i[d]=Z1(x,e[d]),N1(V,r[a],x),r[v]=null;d++}else y2(r[A]),A--;else y2(r[a]),a++;for(;d<=m;){let v=N1(V,i[m+1]);Z1(v,e[d]),i[d++]=v}for(;a<=A;){let v=r[a++];v!==null&&y2(v)}return this.ut=M,b3(V,i),v1}});var D=(V,H)=>{customElements.get(V)||customElements.define(V,H)},r2=V=>customElements.get(V)!==void 0,B3=(V,H)=>{for(let C of H)r2(C)||customElements.whenDefined(C).then(()=>V.requestUpdate())},S1=(V,H,C)=>V.dispatchEvent(new CustomEvent(H,{detail:C,bubbles:!0,composed:!0})),E3=(V,H=!1)=>{H?history.replaceState(history.state,"",V):history.pushState(null,"",V),S1(window,"location-changed",{replace:H})},I=V=>{S1(window,"haptic",V)},R3=V=>p`<svg class="kc-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d=${V}></path>
  </svg>`,S=V=>r2("ha-svg-icon")?p`<ha-svg-icon .path=${V}></ha-svg-icon>`:R3(V),B=(V,H,C,L="",r=!1)=>r2("ha-icon-button")?p`<ha-icon-button
        class=${L}
        ?disabled=${r}
        .path=${V}
        .label=${H}
        @click=${C}
      ></ha-icon-button>`:p`<button
        type="button"
        class="kc-icon-button ${L}"
        aria-label=${H}
        title=${H}
        ?disabled=${r}
        @click=${C}
      >
        ${R3(V)}
      </button>`,$1=(V="Loading")=>r2("ha-spinner")?p`<ha-spinner size="small" aria-label=${V}></ha-spinner>`:p`<span class="kc-spinner" role="progressbar" aria-label=${V}></span>`,F3=(V,H)=>r2("ha-menu-button")?p`<ha-menu-button .hass=${V} .narrow=${H}></ha-menu-button>`:H?B(t3,"Sidebar",C=>S1(C.currentTarget,"hass-toggle-menu")):l,j2=V=>{let H=V?.auth?.external;return H?.config?.hasBarCodeScanner?H:void 0};var N=w`
  :host {
    --kc-space-1: var(--ha-space-1, 4px);
    --kc-space-2: var(--ha-space-2, 8px);
    --kc-space-3: var(--ha-space-3, 12px);
    --kc-space-4: var(--ha-space-4, 16px);
    --kc-space-5: var(--ha-space-5, 20px);
    --kc-space-6: var(--ha-space-6, 24px);
    --kc-space-8: var(--ha-space-8, 32px);

    --kc-radius-s: var(--ha-border-radius-sm, 4px);
    --kc-radius-m: var(--ha-border-radius-md, 8px);
    --kc-radius-l: var(--ha-border-radius-lg, 12px);
    --kc-radius-xl: var(--ha-border-radius-xl, 16px);
    --kc-radius-sheet: var(--ha-border-radius-2xl, 20px);
    --kc-radius-pill: var(--ha-border-radius-pill, 9999px);

    --kc-font-s: var(--ha-font-size-s, 12px);
    --kc-font-m: var(--ha-font-size-m, 14px);
    --kc-font-l: var(--ha-font-size-l, 16px);
    --kc-font-xl: var(--ha-font-size-xl, 20px);
    --kc-font-2xl: var(--ha-font-size-2xl, 24px);
    --kc-weight-normal: var(--ha-font-weight-normal, 400);
    --kc-weight-medium: var(--ha-font-weight-medium, 500);

    --kc-text: var(--primary-text-color, #141414);
    --kc-text-2: var(--secondary-text-color, #5e5e5e);
    --kc-text-disabled: var(--disabled-text-color, #bdbdbd);
    --kc-surface: var(--card-background-color, #fff);
    --kc-background: var(--primary-background-color, #fafafa);
    --kc-divider: var(--divider-color, rgba(0, 0, 0, 0.12));
    --kc-outline: var(--outline-color, var(--kc-divider));
    --kc-primary: var(--primary-color, #009ac7);
    --kc-on-primary: var(--text-primary-color, #fff);
    --kc-fill: color-mix(in srgb, var(--kc-text) 6%, transparent);
    --kc-fill-hover: color-mix(in srgb, var(--kc-text) 9%, transparent);
    --kc-fill-press: color-mix(in srgb, var(--kc-text) 13%, transparent);
    --kc-primary-fill: color-mix(in srgb, var(--kc-primary) 14%, transparent);

    /* Status text is mixed towards the text colour, so it stays readable on
       light and dark surfaces alike. */
    --kc-expired: color-mix(in oklab, var(--error-color, #db4437) 82%, var(--kc-text));
    --kc-soon: color-mix(in oklab, var(--warning-color, #ffa600) 55%, var(--kc-text));
    --kc-expired-fill: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
    --kc-soon-fill: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);

    --kc-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
    --kc-ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
    --kc-duration-press: 150ms;
    --kc-duration-fast: var(--ha-animation-duration-fast, 150ms);

    --kc-safe-bottom: var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));
    --kc-safe-top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));

    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    -webkit-font-smoothing: antialiased;
    -webkit-tap-highlight-color: transparent;
  }
`,$=w`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  [hidden] {
    display: none !important;
  }

  .kc-icon,
  ha-svg-icon {
    width: var(--mdc-icon-size, 24px);
    height: var(--mdc-icon-size, 24px);
    flex: none;
  }
  .kc-icon {
    fill: currentColor;
    display: block;
  }

  /* Stand-in for ha-icon-button. */
  .kc-icon-button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: inherit;
    cursor: pointer;
    flex: none;
    touch-action: manipulation;
    transition: background-color var(--kc-duration-fast) ease;
  }
  .kc-icon-button:active {
    background-color: var(--kc-fill-press);
  }
  @media (hover: hover) and (pointer: fine) {
    .kc-icon-button:hover {
      background-color: var(--kc-fill-hover);
    }
  }
  .kc-icon-button:disabled {
    color: var(--disabled-text-color, #bdbdbd);
    cursor: default;
    background: none;
  }
  .kc-icon-button:focus-visible {
    outline: 2px solid var(--kc-text);
    outline-offset: -4px;
  }
  ha-icon-button {
    flex: none;
  }

  /* Stand-in for ha-spinner. */
  .kc-spinner {
    display: inline-block;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 3px solid var(--kc-primary-fill);
    border-top-color: var(--kc-primary);
    animation: kc-spin 700ms linear infinite;
  }
  @keyframes kc-spin {
    to {
      transform: rotate(360deg);
    }
  }

  /* Buttons, styled like Home Assistant's. */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--kc-space-2);
    min-height: 40px;
    padding: 0 var(--kc-space-4);
    border: 1px solid transparent;
    border-radius: var(--kc-radius-pill);
    background: transparent;
    color: var(--kc-primary);
    font: inherit;
    font-size: var(--kc-font-m);
    font-weight: var(--kc-weight-medium);
    line-height: 1.2;
    text-align: center;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    transition:
      transform var(--kc-duration-press) var(--kc-ease-out),
      background-color var(--kc-duration-fast) ease,
      opacity var(--kc-duration-fast) ease;
    --mdc-icon-size: 20px;
  }
  .btn:active:not(:disabled) {
    transform: scale(0.97);
  }
  .btn:focus-visible {
    outline: 2px solid var(--kc-text);
    outline-offset: 2px;
  }
  .btn:disabled {
    cursor: default;
    opacity: 0.5;
  }
  .btn.filled {
    background: var(--kc-primary);
    color: var(--kc-on-primary);
  }
  .btn.tonal {
    background: var(--kc-primary-fill);
    color: var(--kc-text);
  }
  .btn.neutral {
    background: var(--kc-fill);
    color: var(--kc-text);
  }
  .btn.outlined {
    border-color: var(--kc-outline);
    color: var(--kc-text);
  }
  .btn.danger {
    color: var(--kc-expired);
  }
  .btn.big {
    min-height: 52px;
    font-size: var(--kc-font-l);
    padding: 0 var(--kc-space-6);
    --mdc-icon-size: 24px;
  }
  @media (pointer: coarse) {
    .btn {
      min-height: 44px;
    }
    .btn.big {
      min-height: 52px;
    }
  }
  @media (hover: hover) and (pointer: fine) {
    .btn:hover:not(:disabled) {
      background-color: color-mix(in srgb, var(--kc-primary) 8%, transparent);
    }
    .btn.filled:hover:not(:disabled) {
      background-color: color-mix(in srgb, var(--kc-primary) 88%, var(--kc-text));
    }
    .btn.tonal:hover:not(:disabled) {
      background-color: color-mix(in srgb, var(--kc-primary) 20%, transparent);
    }
    .btn.neutral:hover:not(:disabled),
    .btn.outlined:hover:not(:disabled) {
      background-color: var(--kc-fill-hover);
    }
  }

  /* Chips: one-tap choices. */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kc-space-2);
  }
  .chip {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: var(--kc-space-1);
    min-height: 36px;
    padding: 0 var(--kc-space-3);
    border: 1px solid var(--kc-outline);
    border-radius: var(--kc-radius-m);
    background: transparent;
    color: var(--kc-text);
    font: inherit;
    font-size: var(--kc-font-m);
    font-weight: var(--kc-weight-medium);
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    transition:
      transform var(--kc-duration-press) var(--kc-ease-out),
      background-color var(--kc-duration-fast) ease,
      border-color var(--kc-duration-fast) ease;
    --mdc-icon-size: 18px;
  }
  /* 44px touch target without a bigger chip. */
  .chip::before {
    content: "";
    position: absolute;
    inset: -4px 0;
  }
  .chip:active {
    transform: scale(0.97);
  }
  .chip:focus-visible {
    outline: 2px solid var(--kc-text);
    outline-offset: 2px;
  }
  .chip[aria-checked="true"],
  .chip[aria-pressed="true"] {
    background: var(--kc-primary-fill);
    border-color: transparent;
  }
  @media (hover: hover) and (pointer: fine) {
    .chip:hover {
      background-color: var(--kc-fill-hover);
    }
    .chip[aria-checked="true"]:hover,
    .chip[aria-pressed="true"]:hover {
      background: color-mix(in srgb, var(--kc-primary) 20%, transparent);
    }
  }

  /* Text fields. 16px text, so iOS doesn't zoom in on focus. */
  .field {
    display: flex;
    flex-direction: column;
    gap: var(--kc-space-1);
  }
  .field > label,
  .label {
    font-size: var(--kc-font-s);
    font-weight: var(--kc-weight-medium);
    color: var(--kc-text-2);
  }
  .input {
    width: 100%;
    min-height: 48px;
    padding: 0 var(--kc-space-3);
    border: 1px solid var(--kc-outline);
    border-radius: var(--kc-radius-m);
    background: var(--kc-surface);
    color: var(--kc-text);
    font: inherit;
    font-size: 16px;
    transition: border-color var(--kc-duration-fast) ease;
  }
  .input::placeholder {
    color: var(--kc-text-2);
    opacity: 0.8;
  }
  .input:focus {
    outline: none;
    border-color: var(--kc-primary);
    box-shadow: 0 0 0 1px var(--kc-primary);
  }

  /* Product thumbnails. */
  .thumb {
    position: relative;
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: var(--kc-radius-m);
    background: var(--kc-fill);
    color: var(--kc-text-2);
    display: grid;
    place-items: center;
    overflow: hidden;
    --mdc-icon-size: 22px;
  }
  .thumb img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    background: var(--kc-surface);
  }
  .photo-pick {
    position: relative;
    flex: none;
    align-self: flex-start;
    border-radius: var(--kc-radius-m);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .photo-pick input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
  }
  .photo-pick:focus-within:has(input:focus-visible) {
    outline: 2px solid var(--kc-primary);
    outline-offset: 2px;
  }
  .photo-pick.busy {
    opacity: 0.6;
    cursor: progress;
  }
  .photo-badge {
    position: absolute;
    right: -4px;
    bottom: -4px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--kc-surface);
    color: var(--kc-text);
    box-shadow: 0 0 0 1px var(--kc-divider);
    --mdc-icon-size: 14px;
  }
  .photo-badge svg,
  .photo-badge ha-svg-icon {
    width: 14px;
    height: 14px;
  }
  /* A hairline inside photos, so white packshots keep their edge. */
  .thumb.photo::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--kc-text) 10%, transparent);
    pointer-events: none;
  }

  .status-expired {
    color: var(--kc-expired);
  }
  .status-today,
  .status-soon {
    color: var(--kc-soon);
  }
  .status-ok {
    color: var(--kc-text-2);
  }
  .status-none {
    color: var(--kc-text-2);
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }

  .notice {
    display: flex;
    gap: var(--kc-space-3);
    align-items: flex-start;
    padding: var(--kc-space-3) var(--kc-space-4);
    border-radius: var(--kc-radius-l);
    background: var(--kc-fill);
    color: var(--kc-text);
    font-size: var(--kc-font-m);
    line-height: 1.45;
    --mdc-icon-size: 20px;
  }
  .notice.error {
    background: var(--kc-expired-fill);
  }
  .notice.error > .kc-icon,
  .notice.error > ha-svg-icon {
    color: var(--kc-expired);
  }

  @media (prefers-reduced-motion: reduce) {
    .btn,
    .chip {
      transition: none;
    }
    .btn:active:not(:disabled),
    .chip:active {
      transform: none;
    }
  }
`;var M2=[],K2=0,X2=V=>{K2=V},_3=V=>M2.push(V),b2=V=>{let H=M2.indexOf(V);H!==-1&&M2.splice(H,1)},U=V=>{let H=V.duration??(V.action?6e3:4e3),C=M2[M2.length-1];if(C){C.showToast({...V,duration:H});return}let L=document.querySelector("home-assistant");if(L){L.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:V.message,duration:H,dismissable:!0,bottomOffset:K2,action:V.action&&{text:V.action.text,action:V.action.run}},bubbles:!0,composed:!0}));return}let r=document.querySelector("kc-toast-stack");r||(r=document.createElement("kc-toast-stack"),r.classList.add("page"),document.body.append(r)),r.style.setProperty("--kc-toast-offset",`${K2}px`),r.showToast({...V,duration:H})},N0=0,e2=class extends P{constructor(){super(...arguments);this.items=[];this.timers=new Map}showToast(C){let L={...C,id:++N0,shown:!1};this.items.forEach(r=>this.hide(r.id)),this.items=[...this.items,L],requestAnimationFrame(()=>requestAnimationFrame(()=>{L.shown=!0,this.requestUpdate()})),this.timers.set(L.id,window.setTimeout(()=>this.hide(L.id),C.duration??4e3))}hide(C){window.clearTimeout(this.timers.get(C)),this.timers.delete(C);let L=this.items.find(r=>r.id===C);if(!L||!L.shown){this.items=this.items.filter(r=>r.id!==C);return}L.shown=!1,this.requestUpdate(),window.setTimeout(()=>{this.items=this.items.filter(r=>r.id!==C)},200)}disconnectedCallback(){super.disconnectedCallback(),this.timers.forEach(C=>window.clearTimeout(C)),this.timers.clear(),this.items=[]}render(){return p`<div class="stack" role="status" aria-live="polite">
      ${T3(this.items,C=>C.id,C=>p`<div class="toast ${C.shown?"shown":""}">
            <span class="message">${C.message}</span>
            ${C.action?p`<button
                  type="button"
                  class="action"
                  @click=${()=>{C.action.run(),this.hide(C.id)}}
                >
                  ${C.action.text}
                </button>`:""}
          </div>`)}
    </div>`}};e2.styles=[N,$,w`
      :host {
        display: block;
        pointer-events: none;
      }
      :host(.page) {
        position: fixed;
        left: 0;
        right: 0;
        bottom: calc(var(--kc-safe-bottom) + var(--kc-space-4) + var(--kc-toast-offset, 0px));
        z-index: 8;
      }
      .stack {
        display: grid;
        justify-items: center;
        padding: 0 var(--kc-space-4);
      }
      .toast {
        grid-area: 1 / 1;
        pointer-events: auto;
        display: flex;
        align-items: center;
        gap: var(--kc-space-2);
        min-height: 48px;
        width: min(100%, 560px);
        padding: var(--kc-space-1) var(--kc-space-2) var(--kc-space-1) var(--kc-space-4);
        border-radius: var(--kc-radius-s);
        background: var(--ha-color-neutral-10, #202020);
        color: var(--ha-color-on-neutral-loud, #fff);
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.24);
        font-size: var(--kc-font-m);
        opacity: 0;
        transform: translateY(8px);
        transition:
          opacity 150ms ease,
          transform 150ms ease;
      }
      .toast.shown {
        opacity: 1;
        transform: none;
      }
      .message {
        flex: 1;
        min-width: 0;
        padding: var(--kc-space-2) 0;
      }
      .action {
        flex: none;
        min-height: 40px;
        padding: 0 var(--kc-space-3);
        border: none;
        border-radius: var(--kc-radius-pill);
        background: transparent;
        color: var(--ha-color-primary-60, #37c8fd);
        font: inherit;
        font-weight: var(--kc-weight-medium);
        cursor: pointer;
        touch-action: manipulation;
      }
      .action:active {
        background: rgba(255, 255, 255, 0.12);
      }
      .action:focus-visible {
        outline: 2px solid #fff;
        outline-offset: -2px;
      }
      @media (prefers-reduced-motion: reduce) {
        .toast {
          transform: none;
        }
      }
    `],s([c()],e2.prototype,"items",2);D("kc-toast-stack",e2);var N3=V=>{let[H,C,L]=V.split("-").map(Number);return new Date(H,C-1,L)},E=V=>`${V.getFullYear()}-${String(V.getMonth()+1).padStart(2,"0")}-${String(V.getDate()).padStart(2,"0")}`,q=()=>{let V=new Date;return new Date(V.getFullYear(),V.getMonth(),V.getDate())},i1=(V,H)=>new Date(V.getFullYear(),V.getMonth(),V.getDate()+H),t2=(V,H)=>{let C=new Date(V.getFullYear(),V.getMonth()+H,1),L=new Date(C.getFullYear(),C.getMonth()+1,0).getDate();return C.setDate(Math.min(V.getDate(),L)),C},w2=V=>V===null?null:Math.round((N3(V).getTime()-q().getTime())/864e5),$3=(V,H=2)=>{let C=w2(V);return C===null?"none":C<0?"expired":C===0?"today":C<=H?"soon":"ok"},Y2=V=>V?.locale?.language||V?.language||navigator.language||"en",D3=new Map,U3=(V,H)=>{let C=V+JSON.stringify(H),L=D3.get(C);if(!L){try{L=new Intl.DateTimeFormat(V,H)}catch{L=new Intl.DateTimeFormat("en",H)}D3.set(C,L)}return L},C1=(V,H,C=!1)=>{let L=N3(H),r=L.getFullYear()===q().getFullYear();return U3(Y2(V),{day:"numeric",month:"short",...r?{}:{year:"numeric"},...C?{weekday:"short"}:{}}).format(L)},W3=(V,H)=>{let C=V?.locale?.time_format,L=C==="am_pm"?!0:C==="24"?!1:void 0;return U3(Y2(V),{hour:L===!1?"2-digit":"numeric",minute:"2-digit",hour12:L}).format(H)},G3=(V,H)=>{let C=w2(H);return C===null||H===null?"No date":C<-1?`Expired ${-C} days ago`:C===-1?"Expired yesterday":C===0?"Expires today":C===1?"Expires tomorrow":C<7?`Expires in ${C} days`:`Expires ${C1(V,H)}`},P2=(V,H)=>{let C=w2(H);if(C===null||H===null)return"No expiry date";let L=C1(V,H,!0);return C<-1?`Expired ${-C} days ago, ${L}`:C===-1?`Expired yesterday, ${L}`:C===0?`Expires today, ${L}`:C===1?`Expires tomorrow, ${L}`:C<14?`Expires in ${C} days, ${L}`:`Expires ${L}`},J2=(V,H)=>{let C=-(w2(H)??0);return C<=0?"today":C===1?"yesterday":C<7?`${C} days ago`:`on ${C1(V,H)}`},o1={fridge:"Fridge",freezer:"Freezer",pantry:"Pantry"},a1=V=>`the ${V}`,I3=new Map,j=(V,H)=>{let C=Y2(V),L=I3.get(C);return L||(L=new Intl.NumberFormat(C,{maximumFractionDigits:2}),I3.set(C,L)),L.format(H)},s1=V=>!V||V.unit==="pcs",i2=(V,H,C)=>s1(H)&&C===1?"":`${j(V,C)} ${H?.unit??"pcs"}`,T2=(V,H)=>{if(!(!H||!V)){for(let C of Object.values(V.states))if(C.entity_id.startsWith("person.")&&C.attributes.user_id===H)return C.attributes.friendly_name;if(V.user?.id===H)return V.user.name}},x1=V=>V.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l").replace(/ß/g,"ss");var $0=(V,H)=>({text:"Undo",run:()=>I1(V,H).then(()=>{},C=>U({message:F(C)==="undo_conflict"?"Can't undo: it changed since":"Couldn't undo. Try again."}))}),C5=V=>s1(V.product)&&V.packages[0].quantity>1,z3=async(V,H)=>{let C=H.packages[0],L=H.product?.name??"it",r=C5(H);try{let{event_id:e}=await B1(V,C.id,r?1:void 0);I("success"),U({message:r?`Used one ${L}`:`Used up ${L}`,action:$0(V,e)})}catch{I("failure"),U({message:`Couldn't use ${L}. Try again.`})}};var U0=[[/ice.?cream|frozen.?dessert|lody|eis\b/i,L3],[/egg|jaj|eier/i,j5],[/milk|mlek|milch|kefir|buttermilk|maślank|drink|beverage|juice|sok\b|saft/i,Q5],[/dairy|yog|skyr|cheese|ser\b|käse|kase|twar|quark|butter|masł|masl/i,G5],[/sausage|wurst|kiełb|kielb|ham|szynk|schinken/i,d3],[/meat|chicken|kurcz|beef|pork|mięs|mies|fleisch|poultry/i,J5],[/fish|ryb|fisch|salmon|łoś/i,K5],[/vegetable|warzyw|gemüse|spinach|szpinak|carrot|salad|sałat|kraut|ogór|ogor|pickle/i,U5],[/fruit|owoc|obst|berr|apple|jabł/i,H3],[/bread|chleb|brot|bun|bułk|brezel|pretzel|tortilla|bakery/i,$5],[/pasta|makaron|nudel|noodle|pierog|dumpling|flour|mąka|mehl|rice|ryż/i,a3],[/water|wod|soda|beer|piwo|bottle/i,N5],[/peanut|nut|orzech|nuss|spread/i,A3],[/snack|crisp|chips|cookie|biscuit|ciast|keks|chocolate|czekol|candy|sweet/i,z5]],W0=V=>{let H=`${V?.category??""} ${V?.name??""}`;return U0.find(([C])=>C.test(H))?.[1]??C3},E1=(V,H)=>p`<div
    class="thumb ${V?.image_url?"photo":""}"
    style=${H?`width:${H}px;height:${H}px`:l}
    aria-hidden="true"
  >
    ${V?.image_url?p`<img
          src=${V.image_url}
          alt=""
          loading="lazy"
          decoding="async"
          referrerpolicy="no-referrer"
          @error=${C=>C.target.hidden=!0}
        />`:S(W0(V))}
  </div>`,U1=V=>{if("showPicker"in HTMLInputElement.prototype)try{V.showPicker()}catch{}},W1=(V,H,C,L=!1)=>p`<label class="photo-pick ${L?"busy":""}">
    ${E1(V,H)}
    <span class="photo-badge" aria-hidden="true">${S(Z2)}</span>
    <input
      type="file"
      accept="image/*"
      aria-label=${V?.image_url?"Change photo":"Add photo"}
      ?disabled=${L}
      @change=${r=>{let e=r.target,M=e.files?.[0];e.value="",M&&C(M)}}
    />
  </label>`;var G0={fridge:f2,freezer:p3,pantry:q5},Q3=(V,H,C={})=>{let{product:L}=H,r=L?.name??"Unknown product",e=H.packages.length,M=e>1?`\xD7${e}`:i2(V,L,H.packages[0].quantity),t=C5(H);return p`<li class="row">
    <button type="button" class="row-main" @click=${()=>C.onOpen?.(H)}>
      ${E1(L)}
      <span class="text">
        <span class="name"
          ><span class="name-text">${r}</span>${M?p`<span class="count">${M}</span>`:l}</span
        >
        <span class="sub">
          ${C.showLocation?p`<span class="where" title=${o1[H.location]}
                >${S(G0[H.location])}<span class="visually-hidden"
                  >${o1[H.location]}</span
                ></span
              >`:l}
          <span class="when status-${H.status}">${G3(V,H.expires)}</span>${H.opened?p`<span class="opened">, opened</span>`:l}
        </span>
      </span>
    </button>
    ${C.trailing??(C.onQuickUse?B(t?i3:S2,t?`Use one ${r}`:`${r} used up`,()=>C.onQuickUse(H),"quick"):l)}
  </li>`},q3=w`
  .rows {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .row {
    display: flex;
    align-items: center;
    min-height: 64px;
    padding-right: var(--kc-space-1);
  }
  .row-main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: var(--kc-space-3);
    align-self: stretch;
    padding: var(--kc-space-2) var(--kc-space-2) var(--kc-space-2) var(--kc-space-4);
    border: none;
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    border-radius: 0;
    transition: background-color var(--kc-duration-fast) ease;
  }
  .row-main:active {
    background-color: var(--kc-fill);
  }
  @media (hover: hover) and (pointer: fine) {
    .row-main:hover {
      background-color: var(--kc-fill);
    }
  }
  .row-main:focus-visible {
    outline: 2px solid var(--kc-text);
    outline-offset: -2px;
  }
  .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .name {
    display: flex;
    align-items: baseline;
    gap: var(--kc-space-1);
    font-size: var(--kc-font-l);
    line-height: 1.3;
    color: var(--kc-text);
  }
  .name-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }
  .count {
    flex: none;
    color: var(--kc-text-2);
    font-size: var(--kc-font-m);
    font-variant-numeric: tabular-nums;
  }
  .sub {
    display: flex;
    align-items: center;
    min-width: 0;
    font-size: var(--kc-font-m);
    color: var(--kc-text-2);
    white-space: nowrap;
  }
  .where {
    display: inline-flex;
    margin-right: 6px;
    --mdc-icon-size: 16px;
  }
  .when {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-variant-numeric: tabular-nums;
    --mdc-icon-size: 16px;
  }
  .when.status-expired,
  .when.status-today,
  .when.status-soon {
    font-weight: var(--kc-weight-medium);
  }
  .opened {
    flex: none;
  }
  .row .quick {
    color: var(--kc-text-2);
  }
`;var j3="(max-width: 600px)",H5=n2(j3),V5=300,L5=200,A1=class extends P{constructor(){super(...arguments);this.open=!1;this.heading="";this.hideHeading=!1}connectedCallback(){super.connectedCallback(),this.toggleAttribute("no-footer",!this.querySelector(":scope > [slot=footer]"))}showToast(C){this.toasts?.showToast(C)}close(){!this.dialog?.open||this.closing||(this.dataset.state="closing",b2(this),this.panel.style.transform="",this.closing=window.setTimeout(()=>{this.closing=void 0,this.dialog.close(),delete this.dataset.state,this.open=!1,S1(this,"closed")},L5))}updated(C){C.has("open")&&(this.open&&!this.dialog.open?(window.clearTimeout(this.closing),this.closing=void 0,this.dataset.state="entering",this.dialog.showModal(),_3(this),requestAnimationFrame(()=>requestAnimationFrame(()=>{this.dataset.state==="entering"&&(this.dataset.state="open")}))):!this.open&&this.dialog.open&&(this.open=!0,this.close()))}disconnectedCallback(){super.disconnectedCallback(),b2(this),window.clearTimeout(this.closing)}onCancel(C){C.preventDefault(),this.close()}onPointerDown(C){!matchMedia(j3).matches||this.drag||C.button!==0||C.target.closest("button, a, input, ha-icon-button")||(this.drag={y:C.clientY,t:performance.now(),dy:0,id:C.pointerId},C.currentTarget.setPointerCapture(C.pointerId),this.panel.style.transition="none")}onPointerMove(C){if(!this.drag||C.pointerId!==this.drag.id)return;let L=C.clientY-this.drag.y;this.drag.dy=L;let r=L>0?L:-Math.sqrt(-L)*2;this.panel.style.transform=`translateY(${r}px)`}onPointerUp(C){if(!this.drag||C.pointerId!==this.drag.id)return;let{dy:L,t:r}=this.drag;this.drag=void 0,this.panel.style.transition="";let e=L/(performance.now()-r);L>120||L>10&&e>.5?this.close():this.panel.style.transform=""}render(){return p`<dialog
      aria-label=${this.heading}
      @cancel=${this.onCancel}
      @close=${()=>{this.open&&!this.closing&&(this.open=!1,b2(this),S1(this,"closed"))}}
    >
      <div class="scrim" @click=${()=>this.close()}></div>
      <div class="panel">
        <div
          class="top"
          @pointerdown=${this.onPointerDown}
          @pointermove=${this.onPointerMove}
          @pointerup=${this.onPointerUp}
          @pointercancel=${this.onPointerUp}
        >
          <div class="handle" aria-hidden="true"></div>
          <header>
            <h2 class=${this.hideHeading?"visually-hidden":""}>${this.heading}</h2>
            <slot name="header-actions"></slot>
            ${B(h2,"Close",()=>this.close(),"close")}
          </header>
        </div>
        <div class="body"><slot></slot></div>
        <div class="footer">
          <slot
            name="footer"
            @slotchange=${C=>this.toggleAttribute("no-footer",!C.target.assignedElements().length)}
          ></slot>
        </div>
        <kc-toast-stack class="toasts"></kc-toast-stack>
      </div>
    </dialog>`}};A1.styles=[N,$,w`
      dialog {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        max-width: none;
        max-height: none;
        margin: 0;
        padding: 0;
        border: none;
        background: transparent;
        overflow: hidden;
        color: var(--kc-text);
      }
      dialog::backdrop {
        background: transparent;
      }
      .scrim {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
        opacity: 0;
        transition: opacity ${V5}ms ease;
      }
      .panel {
        position: absolute;
        display: flex;
        flex-direction: column;
        background: var(--kc-surface);
        box-shadow: 0 8px 40px rgba(0, 0, 0, 0.24);
        transition: transform ${V5}ms var(--kc-ease-drawer);
        overflow: hidden;
        isolation: isolate;
      }
      :host([data-state="open"]) .scrim {
        opacity: 1;
      }
      :host([data-state="closing"]) .scrim {
        opacity: 0;
        transition-duration: ${L5}ms;
      }
      :host([data-state="closing"]) .panel {
        transition-duration: ${L5}ms;
      }

      /* Phones: a bottom sheet. */
      @media ${H5} {
        .panel {
          left: 0;
          right: 0;
          bottom: 0;
          max-height: calc(100dvh - var(--kc-safe-top) - var(--kc-space-6));
          border-radius: var(--kc-radius-sheet) var(--kc-radius-sheet) 0 0;
          transform: translateY(100%);
        }
        .footer {
          padding-bottom: calc(var(--kc-space-3) + var(--kc-safe-bottom));
        }
        :host([no-footer]) .body {
          padding-bottom: calc(var(--kc-space-5) + var(--kc-safe-bottom));
        }
      }
      /* Wide screens: a side sheet. */
      @media not ${H5} {
        .panel {
          top: 0;
          right: 0;
          bottom: 0;
          width: min(440px, 100vw);
          border-radius: var(--kc-radius-sheet) 0 0 var(--kc-radius-sheet);
          transform: translateX(100%);
        }
        .handle {
          display: none;
        }
      }
      :host([data-state="open"]) .panel {
        transform: none;
      }

      .top {
        flex: none;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
      }
      @media not ${H5} {
        .top {
          touch-action: auto;
        }
      }
      .handle {
        width: 36px;
        height: 4px;
        margin: var(--kc-space-2) auto 0;
        border-radius: 2px;
        background: color-mix(in srgb, var(--kc-text) 24%, transparent);
      }
      header {
        display: flex;
        align-items: center;
        gap: var(--kc-space-1);
        min-height: 56px;
        padding: 0 var(--kc-space-1) 0 var(--kc-space-5);
      }
      h2 {
        flex: 1;
        min-width: 0;
        margin: 0;
        font-size: var(--kc-font-xl);
        font-weight: var(--kc-weight-normal);
        line-height: 1.25;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      h2.visually-hidden + slot {
        flex: 1;
      }
      header .close {
        margin-left: auto;
      }
      .body {
        flex: 1 1 auto;
        min-height: 0;
        overflow-y: auto;
        overscroll-behavior: contain;
        padding: 0 var(--kc-space-5) var(--kc-space-4);
      }
      .footer {
        flex: none;
        display: flex;
        gap: var(--kc-space-2);
        padding: var(--kc-space-3) var(--kc-space-5);
        border-top: 1px solid var(--kc-divider);
      }
      :host([no-footer]) .footer {
        display: none;
      }
      .toasts {
        position: absolute;
        left: 0;
        right: 0;
        bottom: calc(var(--kc-space-4) + var(--kc-safe-bottom));
        z-index: 1;
      }

      @media (prefers-reduced-motion: reduce) {
        .panel {
          transform: none !important;
          opacity: 0;
          transition: opacity ${V5}ms ease;
        }
        :host([data-state="open"]) .panel {
          opacity: 1;
        }
      }
    `],s([y({type:Boolean,reflect:!0})],A1.prototype,"open",2),s([y()],A1.prototype,"heading",2),s([y({type:Boolean,attribute:"hide-heading"})],A1.prototype,"hideHeading",2),s([J("dialog")],A1.prototype,"dialog",2),s([J(".panel")],A1.prototype,"panel",2),s([J("kc-toast-stack")],A1.prototype,"toasts",2);D("kc-sheet",A1);var r5=async(V,H,C=.85)=>{let L=await createImageBitmap(V),r=Math.min(1,H/Math.max(L.width,L.height)),e=document.createElement("canvas");return e.width=Math.round(L.width*r),e.height=Math.round(L.height*r),e.getContext("2d").drawImage(L,0,0,e.width,e.height),L.close(),e.toDataURL("image/jpeg",C)},G1=V=>r5(V,800,.8);function z0(V,H){var C=Object.setPrototypeOf;C?C(V,H):V.__proto__=H}function Q0(V,H){H===void 0&&(H=V.constructor);var C=Error.captureStackTrace;C&&C(V,H)}var q0=(function(){var V=function(C,L){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,e){r.__proto__=e}||function(r,e){for(var M in e)Object.prototype.hasOwnProperty.call(e,M)&&(r[M]=e[M])},V(C,L)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),K3=(function(V){q0(H,V);function H(C,L){var r=this.constructor,e=V.call(this,C,L)||this;return Object.defineProperty(e,"name",{value:r.name,enumerable:!1,configurable:!0}),z0(e,r.prototype),Q0(e),e}return H})(Error);var j0=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),K0=(function(V){j0(H,V);function H(C){C===void 0&&(C=void 0);var L=V.call(this,C)||this;return L.message=C,L}return H.prototype.getKind=function(){var C=this.constructor;return C.kind},H.kind="Exception",H})(K3),K=K0;var X0=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),Y0=(function(V){X0(H,V);function H(){return V!==null&&V.apply(this,arguments)||this}return H.kind="IllegalArgumentException",H})(K),T=Y0;var J0=(function(){function V(H){if(this.binarizer=H,H===null)throw new T("Binarizer must be non-null.")}return V.prototype.getWidth=function(){return this.binarizer.getWidth()},V.prototype.getHeight=function(){return this.binarizer.getHeight()},V.prototype.getBlackRow=function(H,C){return this.binarizer.getBlackRow(H,C)},V.prototype.getBlackMatrix=function(){return(this.matrix===null||this.matrix===void 0)&&(this.matrix=this.binarizer.getBlackMatrix()),this.matrix},V.prototype.isCropSupported=function(){return this.binarizer.getLuminanceSource().isCropSupported()},V.prototype.crop=function(H,C,L,r){var e=this.binarizer.getLuminanceSource().crop(H,C,L,r);return new V(this.binarizer.createBinarizer(e))},V.prototype.isRotateSupported=function(){return this.binarizer.getLuminanceSource().isRotateSupported()},V.prototype.rotateCounterClockwise=function(){var H=this.binarizer.getLuminanceSource().rotateCounterClockwise();return new V(this.binarizer.createBinarizer(H))},V.prototype.rotateCounterClockwise45=function(){var H=this.binarizer.getLuminanceSource().rotateCounterClockwise45();return new V(this.binarizer.createBinarizer(H))},V.prototype.toString=function(){try{return this.getBlackMatrix().toString()}catch{return""}},V})(),X3=J0;var e5;(function(V){V[V.OTHER=0]="OTHER",V[V.PURE_BARCODE=1]="PURE_BARCODE",V[V.POSSIBLE_FORMATS=2]="POSSIBLE_FORMATS",V[V.TRY_HARDER=3]="TRY_HARDER",V[V.CHARACTER_SET=4]="CHARACTER_SET",V[V.ALLOWED_LENGTHS=5]="ALLOWED_LENGTHS",V[V.ASSUME_CODE_39_CHECK_DIGIT=6]="ASSUME_CODE_39_CHECK_DIGIT",V[V.ENABLE_CODE_39_EXTENDED_MODE=7]="ENABLE_CODE_39_EXTENDED_MODE",V[V.ASSUME_GS1=8]="ASSUME_GS1",V[V.RETURN_CODABAR_START_END=9]="RETURN_CODABAR_START_END",V[V.NEED_RESULT_POINT_CALLBACK=10]="NEED_RESULT_POINT_CALLBACK",V[V.ALLOWED_EAN_EXTENSIONS=11]="ALLOWED_EAN_EXTENSIONS"})(e5||(e5={}));var W=e5;var C7=(function(){function V(H){this.source=H}return V.prototype.getLuminanceSource=function(){return this.source},V.prototype.getWidth=function(){return this.source.getWidth()},V.prototype.getHeight=function(){return this.source.getHeight()},V})(),Y3=C7;var H7=(function(){function V(){}return V.arraycopy=function(H,C,L,r,e){if(H===L&&C<r)for(r+=e-1,C+=e-1;e--;)L[r--]=H[C--];else for(;e--;)L[r++]=H[C++]},V.currentTimeMillis=function(){return Date.now()},V})(),z=H7;var V7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),L7=(function(V){V7(H,V);function H(){return V!==null&&V.apply(this,arguments)||this}return H.kind="IndexOutOfBoundsException",H})(K),J3=L7;var r7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),e7=(function(V){r7(H,V);function H(C,L){C===void 0&&(C=void 0),L===void 0&&(L=void 0);var r=V.call(this,L)||this;return r.index=C,r.message=L,r}return H.kind="ArrayIndexOutOfBoundsException",H})(J3),M5=e7;var M7=function(V){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&V[H],L=0;if(C)return C.call(V);if(V&&typeof V.length=="number")return{next:function(){return V&&L>=V.length&&(V=void 0),{value:V&&V[L++],done:!V}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},t7=(function(){function V(){}return V.fill=function(H,C){for(var L=0,r=H.length;L<r;L++)H[L]=C},V.fillWithin=function(H,C,L,r){V.rangeCheck(H.length,C,L);for(var e=C;e<L;e++)H[e]=r},V.rangeCheck=function(H,C,L){if(C>L)throw new T("fromIndex("+C+") > toIndex("+L+")");if(C<0)throw new M5(C);if(L>H)throw new M5(L)},V.asList=function(){for(var H=[],C=0;C<arguments.length;C++)H[C]=arguments[C];return H},V.create=function(H,C,L){var r=Array.from({length:H});return r.map(function(e){return Array.from({length:C}).fill(L)})},V.createInt32Array=function(H,C,L){var r=Array.from({length:H});return r.map(function(e){return Int32Array.from({length:C}).fill(L)})},V.equals=function(H,C){if(!H||!C||!H.length||!C.length||H.length!==C.length)return!1;for(var L=0,r=H.length;L<r;L++)if(H[L]!==C[L])return!1;return!0},V.hashCode=function(H){var C,L;if(H===null)return 0;var r=1;try{for(var e=M7(H),M=e.next();!M.done;M=e.next()){var t=M.value;r=31*r+t}}catch(i){C={error:i}}finally{try{M&&!M.done&&(L=e.return)&&L.call(e)}finally{if(C)throw C.error}}return r},V.fillUint8Array=function(H,C){for(var L=0;L!==H.length;L++)H[L]=C},V.copyOf=function(H,C){return H.slice(0,C)},V.copyOfUint8Array=function(H,C){if(H.length<=C){var L=new Uint8Array(C);return L.set(H),L}return H.slice(0,C)},V.copyOfRange=function(H,C,L){var r=L-C,e=new Int32Array(r);return z.arraycopy(H,C,e,0,r),e},V.binarySearch=function(H,C,L){L===void 0&&(L=V.numberComparator);for(var r=0,e=H.length-1;r<=e;){var M=e+r>>1,t=L(C,H[M]);if(t>0)r=M+1;else if(t<0)e=M-1;else return M}return-r-1},V.numberComparator=function(H,C){return H-C},V})(),z1=t7;var i7=(function(){function V(){}return V.numberOfTrailingZeros=function(H){var C;if(H===0)return 32;var L=31;return C=H<<16,C!==0&&(L-=16,H=C),C=H<<8,C!==0&&(L-=8,H=C),C=H<<4,C!==0&&(L-=4,H=C),C=H<<2,C!==0&&(L-=2,H=C),L-(H<<1>>>31)},V.numberOfLeadingZeros=function(H){if(H===0)return 32;var C=1;return H>>>16||(C+=16,H<<=16),H>>>24||(C+=8,H<<=8),H>>>28||(C+=4,H<<=4),H>>>30||(C+=2,H<<=2),C-=H>>>31,C},V.toHexString=function(H){return H.toString(16)},V.toBinaryString=function(H){return String(parseInt(String(H),2))},V.bitCount=function(H){return H=H-(H>>>1&1431655765),H=(H&858993459)+(H>>>2&858993459),H=H+(H>>>4)&252645135,H=H+(H>>>8),H=H+(H>>>16),H&63},V.truncDivision=function(H,C){return Math.trunc(H/C)},V.parseInt=function(H,C){return C===void 0&&(C=void 0),parseInt(H,C)},V.MIN_VALUE_32_BITS=-2147483648,V.MAX_VALUE=Number.MAX_SAFE_INTEGER,V})(),t5=i7;var o7=(function(){function V(H,C){H===void 0?(this.size=0,this.bits=new Int32Array(1)):(this.size=H,C==null?this.bits=V.makeArray(H):this.bits=C)}return V.prototype.getSize=function(){return this.size},V.prototype.getSizeInBytes=function(){return Math.floor((this.size+7)/8)},V.prototype.ensureCapacity=function(H){if(H>this.bits.length*32){var C=V.makeArray(H);z.arraycopy(this.bits,0,C,0,this.bits.length),this.bits=C}},V.prototype.get=function(H){return(this.bits[Math.floor(H/32)]&1<<(H&31))!==0},V.prototype.set=function(H){this.bits[Math.floor(H/32)]|=1<<(H&31)},V.prototype.flip=function(H){this.bits[Math.floor(H/32)]^=1<<(H&31)},V.prototype.getNextSet=function(H){var C=this.size;if(H>=C)return C;var L=this.bits,r=Math.floor(H/32),e=L[r];e&=~((1<<(H&31))-1);for(var M=L.length;e===0;){if(++r===M)return C;e=L[r]}var t=r*32+t5.numberOfTrailingZeros(e);return t>C?C:t},V.prototype.getNextUnset=function(H){var C=this.size;if(H>=C)return C;var L=this.bits,r=Math.floor(H/32),e=~L[r];e&=~((1<<(H&31))-1);for(var M=L.length;e===0;){if(++r===M)return C;e=~L[r]}var t=r*32+t5.numberOfTrailingZeros(e);return t>C?C:t},V.prototype.setBulk=function(H,C){this.bits[Math.floor(H/32)]=C},V.prototype.setRange=function(H,C){if(C<H||H<0||C>this.size)throw new T;if(C!==H){C--;for(var L=Math.floor(H/32),r=Math.floor(C/32),e=this.bits,M=L;M<=r;M++){var t=M>L?0:H&31,i=M<r?31:C&31,o=(2<<i)-(1<<t);e[M]|=o}}},V.prototype.clear=function(){for(var H=this.bits.length,C=this.bits,L=0;L<H;L++)C[L]=0},V.prototype.isRange=function(H,C,L){if(C<H||H<0||C>this.size)throw new T;if(C===H)return!0;C--;for(var r=Math.floor(H/32),e=Math.floor(C/32),M=this.bits,t=r;t<=e;t++){var i=t>r?0:H&31,o=t<e?31:C&31,n=(2<<o)-(1<<i)&4294967295;if((M[t]&n)!==(L?n:0))return!1}return!0},V.prototype.appendBit=function(H){this.ensureCapacity(this.size+1),H&&(this.bits[Math.floor(this.size/32)]|=1<<(this.size&31)),this.size++},V.prototype.appendBits=function(H,C){if(C<0||C>32)throw new T("Num bits must be between 0 and 32");this.ensureCapacity(this.size+C);for(var L=C;L>0;L--)this.appendBit((H>>L-1&1)===1)},V.prototype.appendBitArray=function(H){var C=H.size;this.ensureCapacity(this.size+C);for(var L=0;L<C;L++)this.appendBit(H.get(L))},V.prototype.xor=function(H){if(this.size!==H.size)throw new T("Sizes don't match");for(var C=this.bits,L=0,r=C.length;L<r;L++)C[L]^=H.bits[L]},V.prototype.toBytes=function(H,C,L,r){for(var e=0;e<r;e++){for(var M=0,t=0;t<8;t++)this.get(H)&&(M|=1<<7-t),H++;C[L+e]=M}},V.prototype.getBitArray=function(){return this.bits},V.prototype.reverse=function(){for(var H=new Int32Array(this.bits.length),C=Math.floor((this.size-1)/32),L=C+1,r=this.bits,e=0;e<L;e++){var M=r[e];M=M>>1&1431655765|(M&1431655765)<<1,M=M>>2&858993459|(M&858993459)<<2,M=M>>4&252645135|(M&252645135)<<4,M=M>>8&16711935|(M&16711935)<<8,M=M>>16&65535|(M&65535)<<16,H[C-e]=M}if(this.size!==L*32){for(var t=L*32-this.size,i=H[0]>>>t,e=1;e<L;e++){var o=H[e];i|=o<<32-t,H[e-1]=i,i=o>>>t}H[L-1]=i}this.bits=H},V.makeArray=function(H){return new Int32Array(Math.floor((H+31)/32))},V.prototype.equals=function(H){if(!(H instanceof V))return!1;var C=H;return this.size===C.size&&z1.equals(this.bits,C.bits)},V.prototype.hashCode=function(){return 31*this.size+z1.hashCode(this.bits)},V.prototype.toString=function(){for(var H="",C=0,L=this.size;C<L;C++)(C&7)===0&&(H+=" "),H+=this.get(C)?"X":".";return H},V.prototype.clone=function(){return new V(this.size,this.bits.slice())},V.prototype.toArray=function(){for(var H=[],C=0,L=this.size;C<L;C++)H.push(this.get(C));return H},V})(),u1=o7;var a7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),A7=(function(V){a7(H,V);function H(){return V!==null&&V.apply(this,arguments)||this}return H.getFormatInstance=function(){return new H},H.kind="FormatException",H})(K),H1=A7;var n7=function(V){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&V[H],L=0;if(C)return C.call(V);if(V&&typeof V.length=="number")return{next:function(){return V&&L>=V.length&&(V=void 0),{value:V&&V[L++],done:!V}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},h;(function(V){V[V.Cp437=0]="Cp437",V[V.ISO8859_1=1]="ISO8859_1",V[V.ISO8859_2=2]="ISO8859_2",V[V.ISO8859_3=3]="ISO8859_3",V[V.ISO8859_4=4]="ISO8859_4",V[V.ISO8859_5=5]="ISO8859_5",V[V.ISO8859_6=6]="ISO8859_6",V[V.ISO8859_7=7]="ISO8859_7",V[V.ISO8859_8=8]="ISO8859_8",V[V.ISO8859_9=9]="ISO8859_9",V[V.ISO8859_10=10]="ISO8859_10",V[V.ISO8859_11=11]="ISO8859_11",V[V.ISO8859_13=12]="ISO8859_13",V[V.ISO8859_14=13]="ISO8859_14",V[V.ISO8859_15=14]="ISO8859_15",V[V.ISO8859_16=15]="ISO8859_16",V[V.SJIS=16]="SJIS",V[V.Cp1250=17]="Cp1250",V[V.Cp1251=18]="Cp1251",V[V.Cp1252=19]="Cp1252",V[V.Cp1256=20]="Cp1256",V[V.UnicodeBigUnmarked=21]="UnicodeBigUnmarked",V[V.UTF8=22]="UTF8",V[V.ASCII=23]="ASCII",V[V.Big5=24]="Big5",V[V.GB18030=25]="GB18030",V[V.EUC_KR=26]="EUC_KR"})(h||(h={}));var d7=(function(){function V(H,C,L){for(var r,e,M=[],t=3;t<arguments.length;t++)M[t-3]=arguments[t];this.valueIdentifier=H,this.name=L,typeof C=="number"?this.values=Int32Array.from([C]):this.values=C,this.otherEncodingNames=M,V.VALUE_IDENTIFIER_TO_ECI.set(H,this),V.NAME_TO_ECI.set(L,this);for(var i=this.values,o=0,n=i.length;o!==n;o++){var a=i[o];V.VALUES_TO_ECI.set(a,this)}try{for(var A=n7(M),d=A.next();!d.done;d=A.next()){var m=d.value;V.NAME_TO_ECI.set(m,this)}}catch(v){r={error:v}}finally{try{d&&!d.done&&(e=A.return)&&e.call(A)}finally{if(r)throw r.error}}}return V.prototype.getValueIdentifier=function(){return this.valueIdentifier},V.prototype.getName=function(){return this.name},V.prototype.getValue=function(){return this.values[0]},V.getCharacterSetECIByValue=function(H){if(H<0||H>=900)throw new H1("incorect value");var C=V.VALUES_TO_ECI.get(H);if(C===void 0)throw new H1("incorect value");return C},V.getCharacterSetECIByName=function(H){var C=V.NAME_TO_ECI.get(H);if(C===void 0)throw new H1("incorect value");return C},V.prototype.equals=function(H){if(!(H instanceof V))return!1;var C=H;return this.getName()===C.getName()},V.VALUE_IDENTIFIER_TO_ECI=new Map,V.VALUES_TO_ECI=new Map,V.NAME_TO_ECI=new Map,V.Cp437=new V(h.Cp437,Int32Array.from([0,2]),"Cp437"),V.ISO8859_1=new V(h.ISO8859_1,Int32Array.from([1,3]),"ISO-8859-1","ISO88591","ISO8859_1"),V.ISO8859_2=new V(h.ISO8859_2,4,"ISO-8859-2","ISO88592","ISO8859_2"),V.ISO8859_3=new V(h.ISO8859_3,5,"ISO-8859-3","ISO88593","ISO8859_3"),V.ISO8859_4=new V(h.ISO8859_4,6,"ISO-8859-4","ISO88594","ISO8859_4"),V.ISO8859_5=new V(h.ISO8859_5,7,"ISO-8859-5","ISO88595","ISO8859_5"),V.ISO8859_6=new V(h.ISO8859_6,8,"ISO-8859-6","ISO88596","ISO8859_6"),V.ISO8859_7=new V(h.ISO8859_7,9,"ISO-8859-7","ISO88597","ISO8859_7"),V.ISO8859_8=new V(h.ISO8859_8,10,"ISO-8859-8","ISO88598","ISO8859_8"),V.ISO8859_9=new V(h.ISO8859_9,11,"ISO-8859-9","ISO88599","ISO8859_9"),V.ISO8859_10=new V(h.ISO8859_10,12,"ISO-8859-10","ISO885910","ISO8859_10"),V.ISO8859_11=new V(h.ISO8859_11,13,"ISO-8859-11","ISO885911","ISO8859_11"),V.ISO8859_13=new V(h.ISO8859_13,15,"ISO-8859-13","ISO885913","ISO8859_13"),V.ISO8859_14=new V(h.ISO8859_14,16,"ISO-8859-14","ISO885914","ISO8859_14"),V.ISO8859_15=new V(h.ISO8859_15,17,"ISO-8859-15","ISO885915","ISO8859_15"),V.ISO8859_16=new V(h.ISO8859_16,18,"ISO-8859-16","ISO885916","ISO8859_16"),V.SJIS=new V(h.SJIS,20,"SJIS","Shift_JIS"),V.Cp1250=new V(h.Cp1250,21,"Cp1250","windows-1250"),V.Cp1251=new V(h.Cp1251,22,"Cp1251","windows-1251"),V.Cp1252=new V(h.Cp1252,23,"Cp1252","windows-1252"),V.Cp1256=new V(h.Cp1256,24,"Cp1256","windows-1256"),V.UnicodeBigUnmarked=new V(h.UnicodeBigUnmarked,25,"UnicodeBigUnmarked","UTF-16BE","UnicodeBig"),V.UTF8=new V(h.UTF8,26,"UTF8","UTF-8"),V.ASCII=new V(h.ASCII,Int32Array.from([27,170]),"ASCII","US-ASCII"),V.Big5=new V(h.Big5,28,"Big5"),V.GB18030=new V(h.GB18030,29,"GB18030","GB2312","EUC_CN","GBK"),V.EUC_KR=new V(h.EUC_KR,30,"EUC_KR","EUC-KR"),V})(),V1=d7;var p7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),m7=(function(V){p7(H,V);function H(){return V!==null&&V.apply(this,arguments)||this}return H.kind="UnsupportedOperationException",H})(K),Q1=m7;var l7=(function(){function V(){}return V.decode=function(H,C){var L=this.encodingName(C);return this.customDecoder?this.customDecoder(H,L):typeof TextDecoder>"u"||this.shouldDecodeOnFallback(L)?this.decodeFallback(H,L):new TextDecoder(L).decode(H)},V.shouldDecodeOnFallback=function(H){return!1},V.encode=function(H,C){var L=this.encodingName(C);return this.customEncoder?this.customEncoder(H,L):typeof TextEncoder>"u"?this.encodeFallback(H):new TextEncoder().encode(H)},V.isBrowser=function(){return typeof window<"u"&&{}.toString.call(window)==="[object Window]"},V.encodingName=function(H){return typeof H=="string"?H:H.getName()},V.encodingCharacterSet=function(H){return H instanceof V1?H:V1.getCharacterSetECIByName(H)},V.decodeFallback=function(H,C){var L=this.encodingCharacterSet(C);if(V.isDecodeFallbackSupported(L)){for(var r="",e=0,M=H.length;e<M;e++){var t=H[e].toString(16);t.length<2&&(t="0"+t),r+="%"+t}return decodeURIComponent(r)}if(L.equals(V1.UnicodeBigUnmarked))return String.fromCharCode.apply(null,Array.from(new Uint16Array(H.buffer)));throw new Q1("Encoding ".concat(this.encodingName(C)," not supported by fallback."))},V.isDecodeFallbackSupported=function(H){return H.equals(V1.UTF8)||H.equals(V1.ISO8859_1)||H.equals(V1.ASCII)},V.encodeFallback=function(H){for(var C=btoa(unescape(encodeURIComponent(H))),L=C.split(""),r=[],e=0;e<L.length;e++)r.push(L[e].charCodeAt(0));return new Uint8Array(r)},V})(),i5=l7;var v7=(function(){function V(){}return V.castAsNonUtf8Char=function(H,C){C===void 0&&(C=null);var L=C?C.getName():this.ISO88591;return i5.decode(new Uint8Array([H]),L)},V.guessEncoding=function(H,C){if(C!=null&&C.get(W.CHARACTER_SET)!==void 0)return C.get(W.CHARACTER_SET).toString();for(var L=H.length,r=!0,e=!0,M=!0,t=0,i=0,o=0,n=0,a=0,A=0,d=0,m=0,v=0,x=0,g=0,O=H.length>3&&H[0]===239&&H[1]===187&&H[2]===191,Z=0;Z<L&&(r||e||M);Z++){var u=H[Z]&255;M&&(t>0?(u&128)===0?M=!1:t--:(u&128)!==0&&((u&64)===0?M=!1:(t++,(u&32)===0?i++:(t++,(u&16)===0?o++:(t++,(u&8)===0?n++:M=!1))))),r&&(u>127&&u<160?r=!1:u>159&&(u<192||u===215||u===247)&&g++),e&&(a>0?u<64||u===127||u>252?e=!1:a--:u===128||u===160||u>239?e=!1:u>160&&u<224?(A++,m=0,d++,d>v&&(v=d)):u>127?(a++,d=0,m++,m>x&&(x=m)):(d=0,m=0))}return M&&t>0&&(M=!1),e&&a>0&&(e=!1),M&&(O||i+o+n>0)?V.UTF8:e&&(V.ASSUME_SHIFT_JIS||v>=3||x>=3)?V.SHIFT_JIS:r&&e?v===2&&A===2||g*10>=L?V.SHIFT_JIS:V.ISO88591:r?V.ISO88591:e?V.SHIFT_JIS:M?V.UTF8:V.PLATFORM_DEFAULT_ENCODING},V.format=function(H){for(var C=[],L=1;L<arguments.length;L++)C[L-1]=arguments[L];var r=-1;function e(t,i,o,n,a,A){if(t==="%%")return"%";if(C[++r]!==void 0){t=n?parseInt(n.substr(1)):void 0;var d=a?parseInt(a.substr(1)):void 0,m;switch(A){case"s":m=C[r];break;case"c":m=C[r][0];break;case"f":m=parseFloat(C[r]).toFixed(t);break;case"p":m=parseFloat(C[r]).toPrecision(t);break;case"e":m=parseFloat(C[r]).toExponential(t);break;case"x":m=parseInt(C[r]).toString(d||16);break;case"d":m=parseFloat(parseInt(C[r],d||10).toPrecision(t)).toFixed(0);break}m=typeof m=="object"?JSON.stringify(m):(+m).toString(d);for(var v=parseInt(o),x=o&&o[0]+""=="0"?"0":" ";m.length<v;)m=i!==void 0?m+x:x+m;return m}}var M=/%(-)?(0?[0-9]+)?([.][0-9]+)?([#][0-9]+)?([scfpexd%])/g;return H.replace(M,e)},V.getBytes=function(H,C){return i5.encode(H,C)},V.getCharCode=function(H,C){return C===void 0&&(C=0),H.charCodeAt(C)},V.getCharAt=function(H){return String.fromCharCode(H)},V.SHIFT_JIS=V1.SJIS.getName(),V.GB2312="GB2312",V.ISO88591=V1.ISO8859_1.getName(),V.EUC_JP="EUC_JP",V.UTF8=V1.UTF8.getName(),V.PLATFORM_DEFAULT_ENCODING=V.UTF8,V.ASSUME_SHIFT_JIS=!1,V})(),C0=v7;var s7=(function(){function V(H){H===void 0&&(H=""),this.value=H}return V.prototype.enableDecoding=function(H){return this.encoding=H,this},V.prototype.append=function(H){return typeof H=="string"?this.value+=H.toString():this.encoding?this.value+=C0.castAsNonUtf8Char(H,this.encoding):this.value+=String.fromCharCode(H),this},V.prototype.appendChars=function(H,C,L){for(var r=C;C<C+L;r++)this.append(H[r]);return this},V.prototype.length=function(){return this.value.length},V.prototype.charAt=function(H){return this.value.charAt(H)},V.prototype.deleteCharAt=function(H){this.value=this.value.substr(0,H)+this.value.substring(H+1)},V.prototype.setCharAt=function(H,C){this.value=this.value.substr(0,H)+C+this.value.substr(H+1)},V.prototype.substring=function(H,C){return this.value.substring(H,C)},V.prototype.setLengthToZero=function(){this.value=""},V.prototype.toString=function(){return this.value},V.prototype.insert=function(H,C){this.value=this.value.substring(0,H)+C+this.value.substring(H)},V})(),R1=s7;var x7=(function(){function V(H,C,L,r){if(this.width=H,this.height=C,this.rowSize=L,this.bits=r,C==null&&(C=H),this.height=C,H<1||C<1)throw new T("Both dimensions must be greater than 0");L==null&&(L=H+31>>5),this.rowSize=L,r==null&&(this.bits=new Int32Array(this.rowSize*this.height))}return V.parseFromBooleanArray=function(H){for(var C=H.length,L=H[0].length,r=new V(L,C),e=0;e<C;e++)for(var M=H[e],t=0;t<L;t++)M[t]&&r.set(t,e);return r},V.parseFromString=function(H,C,L){if(H===null)throw new T("stringRepresentation cannot be null");for(var r=new Array(H.length),e=0,M=0,t=-1,i=0,o=0;o<H.length;)if(H.charAt(o)===`
`||H.charAt(o)==="\r"){if(e>M){if(t===-1)t=e-M;else if(e-M!==t)throw new T("row lengths do not match");M=e,i++}o++}else if(H.substring(o,o+C.length)===C)o+=C.length,r[e]=!0,e++;else if(H.substring(o,o+L.length)===L)o+=L.length,r[e]=!1,e++;else throw new T("illegal character encountered: "+H.substring(o));if(e>M){if(t===-1)t=e-M;else if(e-M!==t)throw new T("row lengths do not match");i++}for(var n=new V(t,i),a=0;a<e;a++)r[a]&&n.set(Math.floor(a%t),Math.floor(a/t));return n},V.prototype.get=function(H,C){var L=C*this.rowSize+(H>>5);return(this.bits[L]>>>(H&31)&1)!==0},V.prototype.set=function(H,C){var L=C*this.rowSize+(H>>5);this.bits[L]|=1<<(H&31)&4294967295},V.prototype.unset=function(H,C){var L=C*this.rowSize+(H>>5);this.bits[L]&=~(1<<(H&31)&4294967295)},V.prototype.flip=function(H,C){var L=C*this.rowSize+(H>>5);this.bits[L]^=1<<(H&31)&4294967295},V.prototype.xor=function(H){if(this.width!==H.getWidth()||this.height!==H.getHeight()||this.rowSize!==H.getRowSize())throw new T("input matrix dimensions do not match");for(var C=new u1((this.width>>5)+1),L=this.rowSize,r=this.bits,e=0,M=this.height;e<M;e++)for(var t=e*L,i=H.getRow(e,C).getBitArray(),o=0;o<L;o++)r[t+o]^=i[o]},V.prototype.clear=function(){this.bits.fill(0)},V.prototype.setRegion=function(H,C,L,r){if(C<0||H<0)throw new T("Left and top must be nonnegative");if(r<1||L<1)throw new T("Height and width must be at least 1");var e=H+L,M=C+r;if(M>this.height||e>this.width)throw new T("The region must fit inside the matrix");for(var t=this.rowSize,i=this.bits,o=C;o<M;o++)for(var n=o*t,a=H;a<e;a++)i[n+(a>>5)]|=1<<(a&31)&4294967295},V.prototype.getRow=function(H,C){C==null||C.getSize()<this.width?C=new u1(this.width):C.clear();for(var L=this.rowSize,r=this.bits,e=H*L,M=0;M<L;M++)C.setBulk(M*32,r[e+M]);return C},V.prototype.setRow=function(H,C){z.arraycopy(C.getBitArray(),0,this.bits,H*this.rowSize,this.rowSize)},V.prototype.rotate180=function(){for(var H=this.getWidth(),C=this.getHeight(),L=new u1(H),r=new u1(H),e=0,M=Math.floor((C+1)/2);e<M;e++)L=this.getRow(e,L),r=this.getRow(C-1-e,r),L.reverse(),r.reverse(),this.setRow(e,r),this.setRow(C-1-e,L)},V.prototype.getEnclosingRectangle=function(){for(var H=this.width,C=this.height,L=this.rowSize,r=this.bits,e=H,M=C,t=-1,i=-1,o=0;o<C;o++)for(var n=0;n<L;n++){var a=r[o*L+n];if(a!==0){if(o<M&&(M=o),o>i&&(i=o),n*32<e){for(var A=0;(a<<31-A&4294967295)===0;)A++;n*32+A<e&&(e=n*32+A)}if(n*32+31>t){for(var A=31;!(a>>>A);)A--;n*32+A>t&&(t=n*32+A)}}}return t<e||i<M?null:Int32Array.from([e,M,t-e+1,i-M+1])},V.prototype.getTopLeftOnBit=function(){for(var H=this.rowSize,C=this.bits,L=0;L<C.length&&C[L]===0;)L++;if(L===C.length)return null;for(var r=L/H,e=L%H*32,M=C[L],t=0;(M<<31-t&4294967295)===0;)t++;return e+=t,Int32Array.from([e,r])},V.prototype.getBottomRightOnBit=function(){for(var H=this.rowSize,C=this.bits,L=C.length-1;L>=0&&C[L]===0;)L--;if(L<0)return null;for(var r=Math.floor(L/H),e=Math.floor(L%H)*32,M=C[L],t=31;!(M>>>t);)t--;return e+=t,Int32Array.from([e,r])},V.prototype.getWidth=function(){return this.width},V.prototype.getHeight=function(){return this.height},V.prototype.getRowSize=function(){return this.rowSize},V.prototype.equals=function(H){if(!(H instanceof V))return!1;var C=H;return this.width===C.width&&this.height===C.height&&this.rowSize===C.rowSize&&z1.equals(this.bits,C.bits)},V.prototype.hashCode=function(){var H=this.width;return H=31*H+this.width,H=31*H+this.height,H=31*H+this.rowSize,H=31*H+z1.hashCode(this.bits),H},V.prototype.toString=function(H,C,L){return H===void 0&&(H="X "),C===void 0&&(C="  "),L===void 0&&(L=`
`),this.buildToString(H,C,L)},V.prototype.buildToString=function(H,C,L){for(var r=new R1,e=0,M=this.height;e<M;e++){for(var t=0,i=this.width;t<i;t++)r.append(this.get(t,e)?H:C);r.append(L)}return r.toString()},V.prototype.clone=function(){return new V(this.width,this.height,this.rowSize,this.bits.slice())},V})(),B2=x7;var u7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),c7=(function(V){u7(H,V);function H(){return V!==null&&V.apply(this,arguments)||this}return H.getNotFoundInstance=function(){return new H},H.kind="NotFoundException",H})(K),f=c7;var Z7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),S7=(function(V){Z7(H,V);function H(C){var L=V.call(this,C)||this;return L.luminances=H.EMPTY,L.buckets=new Int32Array(H.LUMINANCE_BUCKETS),L}return H.prototype.getBlackRow=function(C,L){var r=this.getLuminanceSource(),e=r.getWidth();L==null||L.getSize()<e?L=new u1(e):L.clear(),this.initArrays(e);for(var M=r.getRow(C,this.luminances),t=this.buckets,i=0;i<e;i++)t[(M[i]&255)>>H.LUMINANCE_SHIFT]++;var o=H.estimateBlackPoint(t);if(e<3)for(var i=0;i<e;i++)(M[i]&255)<o&&L.set(i);else for(var n=M[0]&255,a=M[1]&255,i=1;i<e-1;i++){var A=M[i+1]&255;(a*4-n-A)/2<o&&L.set(i),n=a,a=A}return L},H.prototype.getBlackMatrix=function(){var C=this.getLuminanceSource(),L=C.getWidth(),r=C.getHeight(),e=new B2(L,r);this.initArrays(L);for(var M=this.buckets,t=1;t<5;t++)for(var i=Math.floor(r*t/5),o=C.getRow(i,this.luminances),n=Math.floor(L*4/5),a=Math.floor(L/5);a<n;a++){var A=o[a]&255;M[A>>H.LUMINANCE_SHIFT]++}for(var d=H.estimateBlackPoint(M),m=C.getMatrix(),t=0;t<r;t++)for(var v=t*L,a=0;a<L;a++){var A=m[v+a]&255;A<d&&e.set(a,t)}return e},H.prototype.createBinarizer=function(C){return new H(C)},H.prototype.initArrays=function(C){this.luminances.length<C&&(this.luminances=new Uint8ClampedArray(C)),this.buckets.fill(0)},H.estimateBlackPoint=function(C){for(var L=C.length,r=0,e=0,M=0,t=0;t<L;t++)C[t]>M&&(e=t,M=C[t]),C[t]>r&&(r=C[t]);for(var i=0,o=0,t=0;t<L;t++){var n=t-e,a=C[t]*n*n;a>o&&(i=t,o=a)}if(e>i){var A=e;e=i,i=A}if(i-e<=L/16)throw new f;for(var d=i-1,m=-1,t=i-1;t>e;t--){var v=t-e,a=v*v*(i-t)*(r-C[t]);a>m&&(d=t,m=a)}return d<<H.LUMINANCE_SHIFT},H.LUMINANCE_BITS=5,H.LUMINANCE_SHIFT=8-H.LUMINANCE_BITS,H.LUMINANCE_BUCKETS=1<<H.LUMINANCE_BITS,H.EMPTY=Uint8ClampedArray.from([0]),H})(Y3),E2=S7;var h7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),f7=(function(V){h7(H,V);function H(C){var L=V.call(this,C)||this;return L.matrix=null,L}return H.prototype.getBlackMatrix=function(){if(this.matrix!==null)return this.matrix;var C=this.getLuminanceSource(),L=C.getWidth(),r=C.getHeight();if(L>=H.MINIMUM_DIMENSION&&r>=H.MINIMUM_DIMENSION){var e=C.getMatrix(),M=L>>H.BLOCK_SIZE_POWER;(L&H.BLOCK_SIZE_MASK)!==0&&M++;var t=r>>H.BLOCK_SIZE_POWER;(r&H.BLOCK_SIZE_MASK)!==0&&t++;var i=H.calculateBlackPoints(e,M,t,L,r),o=new B2(L,r);H.calculateThresholdForBlock(e,M,t,L,r,i,o),this.matrix=o}else this.matrix=V.prototype.getBlackMatrix.call(this);return this.matrix},H.prototype.createBinarizer=function(C){return new H(C)},H.calculateThresholdForBlock=function(C,L,r,e,M,t,i){for(var o=M-H.BLOCK_SIZE,n=e-H.BLOCK_SIZE,a=0;a<r;a++){var A=a<<H.BLOCK_SIZE_POWER;A>o&&(A=o);for(var d=H.cap(a,2,r-3),m=0;m<L;m++){var v=m<<H.BLOCK_SIZE_POWER;v>n&&(v=n);for(var x=H.cap(m,2,L-3),g=0,O=-2;O<=2;O++){var Z=t[d+O];g+=Z[x-2]+Z[x-1]+Z[x]+Z[x+1]+Z[x+2]}var u=g/25;H.thresholdBlock(C,v,A,u,e,i)}}},H.cap=function(C,L,r){return C<L?L:C>r?r:C},H.thresholdBlock=function(C,L,r,e,M,t){for(var i=0,o=r*M+L;i<H.BLOCK_SIZE;i++,o+=M)for(var n=0;n<H.BLOCK_SIZE;n++)(C[o+n]&255)<=e&&t.set(L+n,r+i)},H.calculateBlackPoints=function(C,L,r,e,M){for(var t=M-H.BLOCK_SIZE,i=e-H.BLOCK_SIZE,o=new Array(r),n=0;n<r;n++){o[n]=new Int32Array(L);var a=n<<H.BLOCK_SIZE_POWER;a>t&&(a=t);for(var A=0;A<L;A++){var d=A<<H.BLOCK_SIZE_POWER;d>i&&(d=i);for(var m=0,v=255,x=0,g=0,O=a*e+d;g<H.BLOCK_SIZE;g++,O+=e){for(var Z=0;Z<H.BLOCK_SIZE;Z++){var u=C[O+Z]&255;m+=u,u<v&&(v=u),u>x&&(x=u)}if(x-v>H.MIN_DYNAMIC_RANGE)for(g++,O+=e;g<H.BLOCK_SIZE;g++,O+=e)for(var Z=0;Z<H.BLOCK_SIZE;Z++)m+=C[O+Z]&255}var R=m>>H.BLOCK_SIZE_POWER*2;if(x-v<=H.MIN_DYNAMIC_RANGE&&(R=v/2,n>0&&A>0)){var t1=(o[n-1][A]+2*o[n][A-1]+o[n-1][A-1])/4;v<t1&&(R=t1)}o[n][A]=R}}return o},H.BLOCK_SIZE_POWER=3,H.BLOCK_SIZE=1<<H.BLOCK_SIZE_POWER,H.BLOCK_SIZE_MASK=H.BLOCK_SIZE-1,H.MINIMUM_DIMENSION=H.BLOCK_SIZE*5,H.MIN_DYNAMIC_RANGE=24,H})(E2),H0=f7;var o5;(function(V){V[V.AZTEC=0]="AZTEC",V[V.CODABAR=1]="CODABAR",V[V.CODE_39=2]="CODE_39",V[V.CODE_93=3]="CODE_93",V[V.CODE_128=4]="CODE_128",V[V.DATA_MATRIX=5]="DATA_MATRIX",V[V.EAN_8=6]="EAN_8",V[V.EAN_13=7]="EAN_13",V[V.ITF=8]="ITF",V[V.MAXICODE=9]="MAXICODE",V[V.PDF_417=10]="PDF_417",V[V.QR_CODE=11]="QR_CODE",V[V.RSS_14=12]="RSS_14",V[V.RSS_EXPANDED=13]="RSS_EXPANDED",V[V.UPC_A=14]="UPC_A",V[V.UPC_E=15]="UPC_E",V[V.UPC_EAN_EXTENSION=16]="UPC_EAN_EXTENSION",V[V.MICRO_QR_CODE=17]="MICRO_QR_CODE"})(o5||(o5={}));var k=o5;var g7=(function(){function V(H,C,L,r,e,M){L===void 0&&(L=C==null?0:8*C.length),M===void 0&&(M=z.currentTimeMillis()),this.text=H,this.rawBytes=C,this.numBits=L,this.resultPoints=r,this.format=e,this.timestamp=M,this.text=H,this.rawBytes=C,L==null?this.numBits=C==null?0:8*C.length:this.numBits=L,this.resultPoints=r,this.format=e,this.resultMetadata=null,M==null?this.timestamp=z.currentTimeMillis():this.timestamp=M}return V.prototype.getText=function(){return this.text},V.prototype.getRawBytes=function(){return this.rawBytes},V.prototype.getNumBits=function(){return this.numBits},V.prototype.getResultPoints=function(){return this.resultPoints},V.prototype.getBarcodeFormat=function(){return this.format},V.prototype.getResultMetadata=function(){return this.resultMetadata},V.prototype.putMetadata=function(H,C){this.resultMetadata===null&&(this.resultMetadata=new Map),this.resultMetadata.set(H,C)},V.prototype.putAllMetadata=function(H){H!==null&&(this.resultMetadata===null?this.resultMetadata=H:this.resultMetadata=new Map(H))},V.prototype.addResultPoints=function(H){var C=this.resultPoints;if(C===null)this.resultPoints=H;else if(H!==null&&H.length>0){var L=new Array(C.length+H.length);z.arraycopy(C,0,L,0,C.length),z.arraycopy(H,0,L,C.length,H.length),this.resultPoints=L}},V.prototype.getTimestamp=function(){return this.timestamp},V.prototype.toString=function(){return this.text},V})(),n1=g7;var a5;(function(V){V[V.OTHER=0]="OTHER",V[V.ORIENTATION=1]="ORIENTATION",V[V.BYTE_SEGMENTS=2]="BYTE_SEGMENTS",V[V.ERROR_CORRECTION_LEVEL=3]="ERROR_CORRECTION_LEVEL",V[V.ISSUE_NUMBER=4]="ISSUE_NUMBER",V[V.SUGGESTED_PRICE=5]="SUGGESTED_PRICE",V[V.POSSIBLE_COUNTRY=6]="POSSIBLE_COUNTRY",V[V.UPC_EAN_EXTENSION=7]="UPC_EAN_EXTENSION",V[V.PDF417_EXTRA_METADATA=8]="PDF417_EXTRA_METADATA",V[V.STRUCTURED_APPEND_SEQUENCE=9]="STRUCTURED_APPEND_SEQUENCE",V[V.STRUCTURED_APPEND_PARITY=10]="STRUCTURED_APPEND_PARITY",V[V.ERRORS_CORRECTED=11]="ERRORS_CORRECTED"})(a5||(a5={}));var L1=a5;var O7=(function(){function V(){}return V.round=function(H){return isNaN(H)?0:H<=Number.MIN_SAFE_INTEGER?Number.MIN_SAFE_INTEGER:H>=Number.MAX_SAFE_INTEGER?Number.MAX_SAFE_INTEGER:H+(H<0?-.5:.5)|0},V.distance=function(H,C,L,r){var e=H-L,M=C-r;return Math.sqrt(e*e+M*M)},V.sum=function(H){for(var C=0,L=0,r=H.length;L!==r;L++){var e=H[L];C+=e}return C},V})(),V0=O7;var k7=(function(){function V(){}return V.floatToIntBits=function(H){return H},V.MAX_VALUE=Number.MAX_SAFE_INTEGER,V})(),A5=k7;var y7=(function(){function V(H,C){this.x=H,this.y=C}return V.prototype.getX=function(){return this.x},V.prototype.getY=function(){return this.y},V.prototype.equals=function(H){if(H instanceof V){var C=H;return this.x===C.x&&this.y===C.y}return!1},V.prototype.hashCode=function(){return 31*A5.floatToIntBits(this.x)+A5.floatToIntBits(this.y)},V.prototype.toString=function(){return"("+this.x+","+this.y+")"},V.orderBestPatterns=function(H){var C=this.distance(H[0],H[1]),L=this.distance(H[1],H[2]),r=this.distance(H[0],H[2]),e,M,t;if(L>=C&&L>=r?(M=H[0],e=H[1],t=H[2]):r>=L&&r>=C?(M=H[1],e=H[0],t=H[2]):(M=H[2],e=H[0],t=H[1]),this.crossProductZ(e,M,t)<0){var i=e;e=t,t=i}H[0]=e,H[1]=M,H[2]=t},V.distance=function(H,C){return V0.distance(H.x,H.y,C.x,C.y)},V.crossProductZ=function(H,C,L){var r=C.x,e=C.y;return(L.x-r)*(H.y-e)-(L.y-e)*(H.x-r)},V})(),G=y7;var b7=(function(){function V(){}return V.prototype.decode=function(H,C){try{return this.doDecode(H,C)}catch{var L=C&&C.get(W.TRY_HARDER)===!0;if(L&&H.isRotateSupported()){var r=H.rotateCounterClockwise(),e=this.doDecode(r,C),M=e.getResultMetadata(),t=270;M!==null&&M.get(L1.ORIENTATION)===!0&&(t=t+M.get(L1.ORIENTATION)%360),e.putMetadata(L1.ORIENTATION,t);var i=e.getResultPoints();if(i!==null)for(var o=r.getHeight(),n=0;n<i.length;n++)i[n]=new G(o-i[n].getY()-1,i[n].getX());return e}else throw new f}},V.prototype.reset=function(){},V.prototype.doDecode=function(H,C){var L=H.getWidth(),r=H.getHeight(),e=new u1(L),M=C&&C.get(W.TRY_HARDER)===!0,t=Math.max(1,r>>(M?8:5)),i;M?i=r:i=25;for(var o=Math.trunc(r/2),n=0;n<i;n++){var a=Math.trunc((n+1)/2),A=(n&1)===0,d=o+t*(A?a:-a);if(d<0||d>=r)break;try{e=H.getBlackRow(d,e)}catch{continue}for(var m=function(O){if(O===1&&(e.reverse(),C&&C.get(W.NEED_RESULT_POINT_CALLBACK)===!0)){var Z=new Map;C.forEach(function(t1,c1){return Z.set(c1,t1)}),Z.delete(W.NEED_RESULT_POINT_CALLBACK),C=Z}try{var u=v.decodeRow(d,e,C);if(O===1){u.putMetadata(L1.ORIENTATION,180);var R=u.getResultPoints();R!==null&&(R[0]=new G(L-R[0].getX()-1,R[0].getY()),R[1]=new G(L-R[1].getX()-1,R[1].getY()))}return{value:u}}catch{}},v=this,x=0;x<2;x++){var g=m(x);if(typeof g=="object")return g.value}}throw new f},V.recordPattern=function(H,C,L){for(var r=L.length,e=0;e<r;e++)L[e]=0;var M=H.getSize();if(C>=M)throw new f;for(var t=!H.get(C),i=0,o=C;o<M;){if(H.get(o)!==t)L[i]++;else{if(++i===r)break;L[i]=1,t=!t}o++}if(!(i===r||i===r-1&&o===M))throw new f},V.recordPatternInReverse=function(H,C,L){for(var r=L.length,e=H.get(C);C>0&&r>=0;)H.get(--C)!==e&&(r--,e=!e);if(r>=0)throw new f;V.recordPattern(H,C+1,L)},V.patternMatchVariance=function(H,C,L){for(var r=H.length,e=0,M=0,t=0;t<r;t++)e+=H[t],M+=C[t];if(e<M)return Number.POSITIVE_INFINITY;var i=e/M;L*=i;for(var o=0,n=0;n<r;n++){var a=H[n],A=C[n]*i,d=a>A?a-A:A-a;if(d>L)return Number.POSITIVE_INFINITY;o+=d}return o/e},V})(),q1=b7;var w7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),P7=function(V,H){var C=typeof Symbol=="function"&&V[Symbol.iterator];if(!C)return V;var L=C.call(V),r,e=[],M;try{for(;(H===void 0||H-- >0)&&!(r=L.next()).done;)e.push(r.value)}catch(t){M={error:t}}finally{try{r&&!r.done&&(C=L.return)&&C.call(L)}finally{if(M)throw M.error}}return e},T7=function(V,H,C){if(C||arguments.length===2)for(var L=0,r=H.length,e;L<r;L++)(e||!(L in H))&&(e||(e=Array.prototype.slice.call(H,0,L)),e[L]=H[L]);return V.concat(e||Array.prototype.slice.call(H))},B7=(function(V){w7(H,V);function H(){var C=V.apply(this,T7([],P7(arguments),!1))||this;return C.decodeRowStringBuffer="",C}return H.findStartGuardPattern=function(C){for(var L=!1,r,e=0,M=Int32Array.from([0,0,0]);!L;){M=Int32Array.from([0,0,0]),r=H.findGuardPattern(C,e,!1,this.START_END_PATTERN,M);var t=r[0];e=r[1];var i=t-(e-t);i>=0&&(L=C.isRange(i,t,!1))}return r},H.checkChecksum=function(C){return H.checkStandardUPCEANChecksum(C)},H.checkStandardUPCEANChecksum=function(C){var L=C.length;if(L===0)return!1;var r=parseInt(C.charAt(L-1),10);return H.getStandardUPCEANChecksum(C.substring(0,L-1))===r},H.getStandardUPCEANChecksum=function(C){for(var L=C.length,r=0,e=L-1;e>=0;e-=2){var M=C.charAt(e).charCodeAt(0)-48;if(M<0||M>9)throw new H1;r+=M}r*=3;for(var e=L-2;e>=0;e-=2){var M=C.charAt(e).charCodeAt(0)-48;if(M<0||M>9)throw new H1;r+=M}return(1e3-r)%10},H.decodeEnd=function(C,L){return H.findGuardPattern(C,L,!1,H.START_END_PATTERN,new Int32Array(H.START_END_PATTERN.length).fill(0))},H.findGuardPatternWithoutCounters=function(C,L,r,e){return this.findGuardPattern(C,L,r,e,new Int32Array(e.length))},H.findGuardPattern=function(C,L,r,e,M){var t=C.getSize();L=r?C.getNextUnset(L):C.getNextSet(L);for(var i=0,o=L,n=e.length,a=r,A=L;A<t;A++)if(C.get(A)!==a)M[i]++;else{if(i===n-1){if(q1.patternMatchVariance(M,e,H.MAX_INDIVIDUAL_VARIANCE)<H.MAX_AVG_VARIANCE)return Int32Array.from([o,A]);o+=M[0]+M[1];for(var d=M.slice(2,M.length),m=0;m<i-1;m++)M[m]=d[m];M[i-1]=0,M[i]=0,i--}else i++;M[i]=1,a=!a}throw new f},H.decodeDigit=function(C,L,r,e){this.recordPattern(C,r,L);for(var M=this.MAX_AVG_VARIANCE,t=-1,i=e.length,o=0;o<i;o++){var n=e[o],a=q1.patternMatchVariance(L,n,H.MAX_INDIVIDUAL_VARIANCE);a<M&&(M=a,t=o)}if(t>=0)return t;throw new f},H.MAX_AVG_VARIANCE=.48,H.MAX_INDIVIDUAL_VARIANCE=.7,H.START_END_PATTERN=Int32Array.from([1,1,1]),H.MIDDLE_PATTERN=Int32Array.from([1,1,1,1,1]),H.END_PATTERN=Int32Array.from([1,1,1,1,1,1]),H.L_PATTERNS=[Int32Array.from([3,2,1,1]),Int32Array.from([2,2,2,1]),Int32Array.from([2,1,2,2]),Int32Array.from([1,4,1,1]),Int32Array.from([1,1,3,2]),Int32Array.from([1,2,3,1]),Int32Array.from([1,1,1,4]),Int32Array.from([1,3,1,2]),Int32Array.from([1,2,1,3]),Int32Array.from([3,1,1,2])],H})(q1),d1=B7;var E7=function(V){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&V[H],L=0;if(C)return C.call(V);if(V&&typeof V.length=="number")return{next:function(){return V&&L>=V.length&&(V=void 0),{value:V&&V[L++],done:!V}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},R7=(function(){function V(){this.CHECK_DIGIT_ENCODINGS=[24,20,18,17,12,6,3,10,9,5],this.decodeMiddleCounters=Int32Array.from([0,0,0,0]),this.decodeRowStringBuffer=""}return V.prototype.decodeRow=function(H,C,L){var r=this.decodeRowStringBuffer,e=this.decodeMiddle(C,L,r),M=r.toString(),t=V.parseExtensionString(M),i=[new G((L[0]+L[1])/2,H),new G(e,H)],o=new n1(M,null,0,i,k.UPC_EAN_EXTENSION,new Date().getTime());return t!=null&&o.putAllMetadata(t),o},V.prototype.decodeMiddle=function(H,C,L){var r,e,M=this.decodeMiddleCounters;M[0]=0,M[1]=0,M[2]=0,M[3]=0;for(var t=H.getSize(),i=C[1],o=0,n=0;n<5&&i<t;n++){var a=d1.decodeDigit(H,M,i,d1.L_AND_G_PATTERNS);L+=String.fromCharCode(48+a%10);try{for(var A=(r=void 0,E7(M)),d=A.next();!d.done;d=A.next()){var m=d.value;i+=m}}catch(x){r={error:x}}finally{try{d&&!d.done&&(e=A.return)&&e.call(A)}finally{if(r)throw r.error}}a>=10&&(o|=1<<4-n),n!==4&&(i=H.getNextSet(i),i=H.getNextUnset(i))}if(L.length!==5)throw new f;var v=this.determineCheckDigit(o);if(V.extensionChecksum(L.toString())!==v)throw new f;return i},V.extensionChecksum=function(H){for(var C=H.length,L=0,r=C-2;r>=0;r-=2)L+=H.charAt(r).charCodeAt(0)-48;L*=3;for(var r=C-1;r>=0;r-=2)L+=H.charAt(r).charCodeAt(0)-48;return L*=3,L%10},V.prototype.determineCheckDigit=function(H){for(var C=0;C<10;C++)if(H===this.CHECK_DIGIT_ENCODINGS[C])return C;throw new f},V.parseExtensionString=function(H){if(H.length!==5)return null;var C=V.parseExtension5String(H);return C==null?null:new Map([[L1.SUGGESTED_PRICE,C]])},V.parseExtension5String=function(H){var C;switch(H.charAt(0)){case"0":C="\xA3";break;case"5":C="$";break;case"9":switch(H){case"90000":return null;case"99991":return"0.00";case"99990":return"Used"}C="";break;default:C="";break}var L=parseInt(H.substring(1)),r=(L/100).toString(),e=L%100,M=e<10?"0"+e:e.toString();return C+r+"."+M},V})(),L0=R7;var F7=function(V){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&V[H],L=0;if(C)return C.call(V);if(V&&typeof V.length=="number")return{next:function(){return V&&L>=V.length&&(V=void 0),{value:V&&V[L++],done:!V}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},_7=(function(){function V(){this.decodeMiddleCounters=Int32Array.from([0,0,0,0]),this.decodeRowStringBuffer=""}return V.prototype.decodeRow=function(H,C,L){var r=this.decodeRowStringBuffer,e=this.decodeMiddle(C,L,r),M=r.toString(),t=V.parseExtensionString(M),i=[new G((L[0]+L[1])/2,H),new G(e,H)],o=new n1(M,null,0,i,k.UPC_EAN_EXTENSION,new Date().getTime());return t!=null&&o.putAllMetadata(t),o},V.prototype.decodeMiddle=function(H,C,L){var r,e,M=this.decodeMiddleCounters;M[0]=0,M[1]=0,M[2]=0,M[3]=0;for(var t=H.getSize(),i=C[1],o=0,n=0;n<2&&i<t;n++){var a=d1.decodeDigit(H,M,i,d1.L_AND_G_PATTERNS);L+=String.fromCharCode(48+a%10);try{for(var A=(r=void 0,F7(M)),d=A.next();!d.done;d=A.next()){var m=d.value;i+=m}}catch(v){r={error:v}}finally{try{d&&!d.done&&(e=A.return)&&e.call(A)}finally{if(r)throw r.error}}a>=10&&(o|=1<<1-n),n!==1&&(i=H.getNextSet(i),i=H.getNextUnset(i))}if(L.length!==2)throw new f;if(parseInt(L.toString())%4!==o)throw new f;return i},V.parseExtensionString=function(H){return H.length!==2?null:new Map([[L1.ISSUE_NUMBER,parseInt(H)]])},V})(),r0=_7;var D7=(function(){function V(){}return V.decodeRow=function(H,C,L){var r=d1.findGuardPattern(C,L,!1,this.EXTENSION_START_PATTERN,new Int32Array(this.EXTENSION_START_PATTERN.length).fill(0));try{var e=new L0;return e.decodeRow(H,C,r)}catch{var M=new r0;return M.decodeRow(H,C,r)}},V.EXTENSION_START_PATTERN=Int32Array.from([1,1,2]),V})(),e0=D7;var I7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),N7=(function(V){I7(H,V);function H(){return V!==null&&V.apply(this,arguments)||this}return H.getChecksumInstance=function(){return new H},H.kind="ChecksumException",H})(K),M0=N7;var $7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),U7=(function(V){$7(H,V);function H(){var C=V.call(this)||this;C.decodeRowStringBuffer="",H.L_AND_G_PATTERNS=H.L_PATTERNS.map(function(t){return Int32Array.from(t)});for(var L=10;L<20;L++){for(var r=H.L_PATTERNS[L-10],e=new Int32Array(r.length),M=0;M<r.length;M++)e[M]=r[r.length-M-1];H.L_AND_G_PATTERNS[L]=e}return C}return H.prototype.decodeRow=function(C,L,r){var e=H.findStartGuardPattern(L),M=r==null?null:r.get(W.NEED_RESULT_POINT_CALLBACK);if(M!=null){var t=new G((e[0]+e[1])/2,C);M.foundPossibleResultPoint(t)}var i=this.decodeMiddle(L,e,this.decodeRowStringBuffer),o=i.rowOffset,n=i.resultString;if(M!=null){var a=new G(o,C);M.foundPossibleResultPoint(a)}var A=H.decodeEnd(L,o);if(M!=null){var d=new G((A[0]+A[1])/2,C);M.foundPossibleResultPoint(d)}var m=A[1],v=m+(m-A[0]);if(v>=L.getSize()||!L.isRange(m,v,!1))throw new f;var x=n.toString();if(x.length<8)throw new H1;if(!H.checkChecksum(x))throw new M0;var g=(e[1]+e[0])/2,O=(A[1]+A[0])/2,Z=this.getBarcodeFormat(),u=[new G(g,C),new G(O,C)],R=new n1(x,null,0,u,Z,new Date().getTime()),t1=0;try{var c1=e0.decodeRow(C,L,A[1]);R.putMetadata(L1.UPC_EAN_EXTENSION,c1.getText()),R.putAllMetadata(c1.getResultMetadata()),R.addResultPoints(c1.getResultPoints()),t1=c1.getText().length}catch{}var c5=r==null?null:r.get(W.ALLOWED_EAN_EXTENSIONS);if(c5!=null){var Z5=!1;for(var S0 in c5)if(t1.toString()===S0){Z5=!0;break}if(!Z5)throw new f}return Z===k.EAN_13||k.UPC_A,R},H.checkChecksum=function(C){return H.checkStandardUPCEANChecksum(C)},H.checkStandardUPCEANChecksum=function(C){var L=C.length;if(L===0)return!1;var r=parseInt(C.charAt(L-1),10);return H.getStandardUPCEANChecksum(C.substring(0,L-1))===r},H.getStandardUPCEANChecksum=function(C){for(var L=C.length,r=0,e=L-1;e>=0;e-=2){var M=C.charAt(e).charCodeAt(0)-48;if(M<0||M>9)throw new H1;r+=M}r*=3;for(var e=L-2;e>=0;e-=2){var M=C.charAt(e).charCodeAt(0)-48;if(M<0||M>9)throw new H1;r+=M}return(1e3-r)%10},H.decodeEnd=function(C,L){return H.findGuardPattern(C,L,!1,H.START_END_PATTERN,new Int32Array(H.START_END_PATTERN.length).fill(0))},H})(d1),b=U7;var W7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),t0=function(V){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&V[H],L=0;if(C)return C.call(V);if(V&&typeof V.length=="number")return{next:function(){return V&&L>=V.length&&(V=void 0),{value:V&&V[L++],done:!V}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},G7=(function(V){W7(H,V);function H(){var C=V.call(this)||this;return C.decodeMiddleCounters=Int32Array.from([0,0,0,0]),C}return H.prototype.decodeMiddle=function(C,L,r){var e,M,t,i,o=this.decodeMiddleCounters;o[0]=0,o[1]=0,o[2]=0,o[3]=0;for(var n=C.getSize(),a=L[1],A=0,d=0;d<6&&a<n;d++){var m=b.decodeDigit(C,o,a,b.L_AND_G_PATTERNS);r+=String.fromCharCode(48+m%10);try{for(var v=(e=void 0,t0(o)),x=v.next();!x.done;x=v.next()){var g=x.value;a+=g}}catch(R){e={error:R}}finally{try{x&&!x.done&&(M=v.return)&&M.call(v)}finally{if(e)throw e.error}}m>=10&&(A|=1<<5-d)}r=H.determineFirstDigit(r,A);var O=b.findGuardPattern(C,a,!0,b.MIDDLE_PATTERN,new Int32Array(b.MIDDLE_PATTERN.length).fill(0));a=O[1];for(var d=0;d<6&&a<n;d++){var m=b.decodeDigit(C,o,a,b.L_PATTERNS);r+=String.fromCharCode(48+m);try{for(var Z=(t=void 0,t0(o)),u=Z.next();!u.done;u=Z.next()){var g=u.value;a+=g}}catch(c1){t={error:c1}}finally{try{u&&!u.done&&(i=Z.return)&&i.call(Z)}finally{if(t)throw t.error}}}return{rowOffset:a,resultString:r}},H.prototype.getBarcodeFormat=function(){return k.EAN_13},H.determineFirstDigit=function(C,L){for(var r=0;r<10;r++)if(L===this.FIRST_DIGIT_ENCODINGS[r])return C=String.fromCharCode(48+r)+C,C;throw new f},H.FIRST_DIGIT_ENCODINGS=[0,11,13,14,19,25,28,21,22,26],H})(b),o2=G7;var z7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),i0=function(V){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&V[H],L=0;if(C)return C.call(V);if(V&&typeof V.length=="number")return{next:function(){return V&&L>=V.length&&(V=void 0),{value:V&&V[L++],done:!V}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},Q7=(function(V){z7(H,V);function H(){var C=V.call(this)||this;return C.decodeMiddleCounters=Int32Array.from([0,0,0,0]),C}return H.prototype.decodeMiddle=function(C,L,r){var e,M,t,i,o=this.decodeMiddleCounters;o[0]=0,o[1]=0,o[2]=0,o[3]=0;for(var n=C.getSize(),a=L[1],A=0;A<4&&a<n;A++){var d=b.decodeDigit(C,o,a,b.L_PATTERNS);r+=String.fromCharCode(48+d);try{for(var m=(e=void 0,i0(o)),v=m.next();!v.done;v=m.next()){var x=v.value;a+=x}}catch(u){e={error:u}}finally{try{v&&!v.done&&(M=m.return)&&M.call(m)}finally{if(e)throw e.error}}}var g=b.findGuardPattern(C,a,!0,b.MIDDLE_PATTERN,new Int32Array(b.MIDDLE_PATTERN.length).fill(0));a=g[1];for(var A=0;A<4&&a<n;A++){var d=b.decodeDigit(C,o,a,b.L_PATTERNS);r+=String.fromCharCode(48+d);try{for(var O=(t=void 0,i0(o)),Z=O.next();!Z.done;Z=O.next()){var x=Z.value;a+=x}}catch(t1){t={error:t1}}finally{try{Z&&!Z.done&&(i=O.return)&&i.call(O)}finally{if(t)throw t.error}}}return{rowOffset:a,resultString:r}},H.prototype.getBarcodeFormat=function(){return k.EAN_8},H})(b),n5=Q7;var q7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),j7=function(V,H){var C=typeof Symbol=="function"&&V[Symbol.iterator];if(!C)return V;var L=C.call(V),r,e=[],M;try{for(;(H===void 0||H-- >0)&&!(r=L.next()).done;)e.push(r.value)}catch(t){M={error:t}}finally{try{r&&!r.done&&(C=L.return)&&C.call(L)}finally{if(M)throw M.error}}return e},K7=function(V,H,C){if(C||arguments.length===2)for(var L=0,r=H.length,e;L<r;L++)(e||!(L in H))&&(e||(e=Array.prototype.slice.call(H,0,L)),e[L]=H[L]);return V.concat(e||Array.prototype.slice.call(H))},X7=(function(V){q7(H,V);function H(){var C=V.apply(this,K7([],j7(arguments),!1))||this;return C.ean13Reader=new o2,C}return H.prototype.getBarcodeFormat=function(){return k.UPC_A},H.prototype.decode=function(C,L){return this.maybeReturnResult(this.ean13Reader.decode(C))},H.prototype.decodeRow=function(C,L,r){return this.maybeReturnResult(this.ean13Reader.decodeRow(C,L,r))},H.prototype.decodeMiddle=function(C,L,r){return this.ean13Reader.decodeMiddle(C,L,r)},H.prototype.maybeReturnResult=function(C){var L=C.getText();if(L.charAt(0)==="0"){var r=new n1(L.substring(1),null,null,C.getResultPoints(),k.UPC_A);return C.getResultMetadata()!=null&&r.putAllMetadata(C.getResultMetadata()),r}else throw new f},H.prototype.reset=function(){this.ean13Reader.reset()},H})(b),d5=X7;var Y7=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),J7=function(V){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&V[H],L=0;if(C)return C.call(V);if(V&&typeof V.length=="number")return{next:function(){return V&&L>=V.length&&(V=void 0),{value:V&&V[L++],done:!V}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},C9=(function(V){Y7(H,V);function H(){var C=V.call(this)||this;return C.decodeMiddleCounters=new Int32Array(4),C}return H.prototype.decodeMiddle=function(C,L,r){var e,M,t=this.decodeMiddleCounters.map(function(x){return x});t[0]=0,t[1]=0,t[2]=0,t[3]=0;for(var i=C.getSize(),o=L[1],n=0,a=0;a<6&&o<i;a++){var A=H.decodeDigit(C,t,o,H.L_AND_G_PATTERNS);r+=String.fromCharCode(48+A%10);try{for(var d=(e=void 0,J7(t)),m=d.next();!m.done;m=d.next()){var v=m.value;o+=v}}catch(x){e={error:x}}finally{try{m&&!m.done&&(M=d.return)&&M.call(d)}finally{if(e)throw e.error}}A>=10&&(n|=1<<5-a)}return H.determineNumSysAndCheckDigit(new R1(r),n),o},H.prototype.decodeEnd=function(C,L){return H.findGuardPatternWithoutCounters(C,L,!0,H.MIDDLE_END_PATTERN)},H.prototype.checkChecksum=function(C){return b.checkChecksum(H.convertUPCEtoUPCA(C))},H.determineNumSysAndCheckDigit=function(C,L){for(var r=0;r<=1;r++)for(var e=0;e<10;e++)if(L===this.NUMSYS_AND_CHECK_DIGIT_PATTERNS[r][e]){C.insert(0,"0"+r),C.append("0"+e);return}throw f.getNotFoundInstance()},H.prototype.getBarcodeFormat=function(){return k.UPC_E},H.convertUPCEtoUPCA=function(C){var L=C.slice(1,7).split("").map(function(M){return M.charCodeAt(0)}),r=new R1;r.append(C.charAt(0));var e=L[5];switch(e){case 0:case 1:case 2:r.appendChars(L,0,2),r.append(e),r.append("0000"),r.appendChars(L,2,3);break;case 3:r.appendChars(L,0,3),r.append("00000"),r.appendChars(L,3,2);break;case 4:r.appendChars(L,0,4),r.append("00000"),r.append(L[4]);break;default:r.appendChars(L,0,5),r.append("0000"),r.append(e);break}return C.length>=8&&r.append(C.charAt(7)),r.toString()},H.MIDDLE_END_PATTERN=Int32Array.from([1,1,1,1,1,1]),H.NUMSYS_AND_CHECK_DIGIT_PATTERNS=[Int32Array.from([56,52,50,49,44,38,35,42,41,37]),Int32Array.from([7,11,13,14,19,25,28,21,22,1])],H})(b),p5=C9;var H9=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),o0=function(V){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&V[H],L=0;if(C)return C.call(V);if(V&&typeof V.length=="number")return{next:function(){return V&&L>=V.length&&(V=void 0),{value:V&&V[L++],done:!V}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},V9=(function(V){H9(H,V);function H(C){var L=V.call(this)||this,r=C==null?null:C.get(W.POSSIBLE_FORMATS),e=[];return r!=null&&(r.indexOf(k.EAN_13)>-1&&e.push(new o2),r.indexOf(k.UPC_A)>-1&&e.push(new d5),r.indexOf(k.EAN_8)>-1&&e.push(new n5),r.indexOf(k.UPC_E)>-1&&e.push(new p5)),e.length===0&&(e.push(new o2),e.push(new d5),e.push(new n5),e.push(new p5)),L.readers=e,L}return H.prototype.decodeRow=function(C,L,r){var e,M;try{for(var t=o0(this.readers),i=t.next();!i.done;i=t.next()){var o=i.value;try{var n=o.decodeRow(C,L,r),a=n.getBarcodeFormat()===k.EAN_13&&n.getText().charAt(0)==="0",A=r==null?null:r.get(W.POSSIBLE_FORMATS),d=A==null||A.includes(k.UPC_A);if(a&&d){var m=n.getRawBytes(),v=new n1(n.getText().substring(1),m,m?m.length:null,n.getResultPoints(),k.UPC_A);return v.putAllMetadata(n.getResultMetadata()),v}return n}catch{}}}catch(x){e={error:x}}finally{try{i&&!i.done&&(M=t.return)&&M.call(t)}finally{if(e)throw e.error}}throw new f},H.prototype.reset=function(){var C,L;try{for(var r=o0(this.readers),e=r.next();!e.done;e=r.next()){var M=e.value;M.reset()}}catch(t){C={error:t}}finally{try{e&&!e.done&&(L=r.return)&&L.call(r)}finally{if(C)throw C.error}}},H})(q1),a0=V9;var L9=(function(){function V(H,C){this.width=H,this.height=C}return V.prototype.getWidth=function(){return this.width},V.prototype.getHeight=function(){return this.height},V.prototype.isCropSupported=function(){return!1},V.prototype.crop=function(H,C,L,r){throw new Q1("This luminance source does not support cropping.")},V.prototype.isRotateSupported=function(){return!1},V.prototype.rotateCounterClockwise=function(){throw new Q1("This luminance source does not support rotation by 90 degrees.")},V.prototype.rotateCounterClockwise45=function(){throw new Q1("This luminance source does not support rotation by 45 degrees.")},V.prototype.toString=function(){for(var H=new Uint8ClampedArray(this.width),C=new R1,L=0;L<this.height;L++){for(var r=this.getRow(L,H),e=0;e<this.width;e++){var M=r[e]&255,t=void 0;M<64?t="#":M<128?t="+":M<192?t=".":t=" ",C.append(t)}C.append(`
`)}return C.toString()},V})(),R2=L9;var r9=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),e9=(function(V){r9(H,V);function H(C){var L=V.call(this,C.getWidth(),C.getHeight())||this;return L.delegate=C,L}return H.prototype.getRow=function(C,L){for(var r=this.delegate.getRow(C,L),e=this.getWidth(),M=0;M<e;M++)r[M]=255-(r[M]&255);return r},H.prototype.getMatrix=function(){for(var C=this.delegate.getMatrix(),L=this.getWidth()*this.getHeight(),r=new Uint8ClampedArray(L),e=0;e<L;e++)r[e]=255-(C[e]&255);return r},H.prototype.isCropSupported=function(){return this.delegate.isCropSupported()},H.prototype.crop=function(C,L,r,e){return new H(this.delegate.crop(C,L,r,e))},H.prototype.isRotateSupported=function(){return this.delegate.isRotateSupported()},H.prototype.invert=function(){return this.delegate},H.prototype.rotateCounterClockwise=function(){return new H(this.delegate.rotateCounterClockwise())},H.prototype.rotateCounterClockwise45=function(){return new H(this.delegate.rotateCounterClockwise45())},H})(R2),A0=e9;var M9=(function(){var V=function(H,C){return V=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,r){L.__proto__=r}||function(L,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(L[e]=r[e])},V(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");V(H,C);function L(){this.constructor=H}H.prototype=C===null?Object.create(C):(L.prototype=C.prototype,new L)}})(),t9=(function(V){M9(H,V);function H(C,L,r,e,M,t,i){var o=V.call(this,L,r)||this;if(o.dataWidth=e,o.dataHeight=M,o.left=t,o.top=i,C.BYTES_PER_ELEMENT===4){for(var n=L*r,a=new Uint8ClampedArray(n),A=0;A<n;A++){var d=C[A],m=d>>16&255,v=d>>7&510,x=d&255;a[A]=(m+v+x)/4&255}o.luminances=a}else o.luminances=C;if(e===void 0&&(o.dataWidth=L),M===void 0&&(o.dataHeight=r),t===void 0&&(o.left=0),i===void 0&&(o.top=0),o.left+L>o.dataWidth||o.top+r>o.dataHeight)throw new T("Crop rectangle does not fit within image data.");return o}return H.prototype.getRow=function(C,L){if(C<0||C>=this.getHeight())throw new T("Requested row is outside the image: "+C);var r=this.getWidth();(L==null||L.length<r)&&(L=new Uint8ClampedArray(r));var e=(C+this.top)*this.dataWidth+this.left;return z.arraycopy(this.luminances,e,L,0,r),L},H.prototype.getMatrix=function(){var C=this.getWidth(),L=this.getHeight();if(C===this.dataWidth&&L===this.dataHeight)return this.luminances;var r=C*L,e=new Uint8ClampedArray(r),M=this.top*this.dataWidth+this.left;if(C===this.dataWidth)return z.arraycopy(this.luminances,M,e,0,r),e;for(var t=0;t<L;t++){var i=t*C;z.arraycopy(this.luminances,M,e,i,C),M+=this.dataWidth}return e},H.prototype.isCropSupported=function(){return!0},H.prototype.crop=function(C,L,r,e){return new H(this.luminances,r,e,this.dataWidth,this.dataHeight,this.left+C,this.top+L)},H.prototype.invert=function(){return new A0(this)},H})(R2),n0=t9;var d0=new Map,i9=new Map([[W.TRY_HARDER,!0]]),o9=new a0(d0),m5=0,p0=(V,H,C)=>{let L=new n0(V,H,C);m5++;let r=m5%2?new E2(L):new H0(L);try{return o9.decode(new X3(r),m5%4===0?i9:d0).getText()}catch{return null}};var a9=["ean_13","ean_8","upc_a","upc_e"],l5=V=>{if(!/^\d{6,14}$/.test(V))return!1;if(![8,12,13,14].includes(V.length))return!0;let H=V.split("").map(Number),C=H.pop();return(10-H.reverse().reduce((r,e,M)=>r+e*(M%2===0?3:1),0)%10)%10===C},m0,A9=()=>{let V=window.BarcodeDetector;return V?V.getSupportedFormats().then(H=>{let C=a9.filter(r=>H.includes(r));if(!C.includes("ean_13"))return null;let L=new V({formats:C});return{detect:async r=>{let e=await L.detect(r);return e.length?e[0].rawValue:null}}}).catch(()=>null):Promise.resolve(null)},n9=()=>{let V=document.createElement("canvas"),H=V.getContext("2d",{willReadFrequently:!0});return{detect:async C=>{let L=C.videoWidth,r=C.videoHeight;if(!L||!r)return null;let e=L*.9,M=r*.5,t=Math.min(1,720/e),i=Math.round(e*t),o=Math.round(M*t);V.width=i,V.height=o,H.drawImage(C,(L-e)/2,(r-M)/2,e,M,0,0,i,o);let{data:n}=H.getImageData(0,0,i,o),a=new Uint8ClampedArray(i*o);for(let A=0,d=0;d<a.length;A+=4,d++)a[d]=n[A]*77+n[A+1]*150+n[A+2]*29>>8;return p0(a,i,o)}}},h1=class extends P{constructor(){super(...arguments);this.active=!1;this.camera="starting";this.run=0;this.onVisibility=()=>{document.hidden?this.stop():this.active&&this.start()}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibility)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisibility),this.stop()}updated(C){C.has("active")&&(this.active?this.start():this.stop())}async start(){this.stop();let C=++this.run;if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){this.camera="insecure";return}this.camera="starting";try{let M=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}}});if(C!==this.run){M.getTracks().forEach(t=>t.stop());return}this.stream=M}catch(M){let t=M?.name;this.camera=t==="NotAllowedError"||t==="SecurityError"?"denied":t==="NotFoundError"||t==="OverconstrainedError"?"nocamera":"error";return}this.camera="scanning",await this.updateComplete;let L=this.video;L.srcObject=this.stream;try{await L.play()}catch{}let r=this.stream.getVideoTracks()[0],e=r.getCapabilities?.()??{};this.torch=e.torch?!1:void 0,r.applyConstraints({advanced:[{focusMode:"continuous"}]}).catch(()=>{}),m0??=A9(),this.detector=await m0??n9(),C===this.run&&this.loop(C)}stop(){this.run++,window.clearTimeout(this.timer),this.stream?.getTracks().forEach(C=>C.stop()),this.stream=void 0,this.video&&(this.video.srcObject=null)}loop(C){this.timer=window.setTimeout(async()=>{if(C!==this.run)return;let L=this.video;if(L&&L.readyState>=2&&this.detector)try{let r=await this.detector.detect(L);C===this.run&&r&&this.found(r)}catch{}else L?.paused&&L.play().catch(()=>{});C===this.run&&this.loop(C)},120)}found(C){if(!l5(C))return;let L=Date.now();if(this.last&&this.last.code===C&&L-this.last.at<3e3){this.last.at=L;return}this.last={code:C,at:L},I("success"),navigator.vibrate?.(30),S1(this,"barcode",{value:C})}async toggleTorch(){let C=this.stream?.getVideoTracks()[0];if(!C||this.torch===void 0)return;let L=!this.torch;try{await C.applyConstraints({advanced:[{torch:L}]}),this.torch=L}catch{this.torch=void 0}}renderProblem(){let C={insecure:[e3,"The camera needs a secure connection","Browsers only allow the camera on https:// addresses. Open Home Assistant through its https address, for example through Home Assistant Cloud, to scan here. You can type the barcode instead.",!1],denied:[c2,"Camera access is off","Allow the camera for Home Assistant in your browser or phone settings, then try again.",!0],nocamera:[c2,"No camera found","Type the barcode instead.",!1],error:[c2,"The camera didn't start","Another app may be using it. Close it, then try again.",!0]},[L,r,e,M]=C[this.camera];return p`<div class="problem" role="alert">
      ${S(L)}
      <p class="title">${r}</p>
      <p class="text">${e}</p>
      ${M?p`<button type="button" class="btn neutral" @click=${()=>this.start()}>Try again</button>`:l}
    </div>`}render(){let C=this.camera==="scanning"||this.camera==="starting";return p`<div class="frame ${C?"live":""}">
      ${C?p`<video playsinline muted autoplay aria-hidden="true"></video>
            <div class="guide" aria-hidden="true"></div>
            ${this.torch!==void 0?p`<button
                  type="button"
                  class="torch"
                  aria-pressed=${this.torch?"true":"false"}
                  aria-label="Torch"
                  @click=${this.toggleTorch}
                >
                  ${S(this.torch?X5:Y5)}
                </button>`:l}
            <p class="hint">
              ${this.camera==="starting"?"Starting the camera\u2026":"Hold the barcode inside the frame"}
            </p>`:this.renderProblem()}
    </div>`}};h1.styles=[N,$,w`
      :host {
        display: block;
      }
      .frame {
        position: relative;
        aspect-ratio: 4 / 3;
        border-radius: var(--kc-radius-xl);
        overflow: hidden;
        background: var(--kc-fill);
        isolation: isolate;
      }
      .frame.live {
        background: #000;
      }
      video {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .guide {
        position: absolute;
        left: 8%;
        right: 8%;
        top: 28%;
        bottom: 28%;
        border-radius: var(--kc-radius-l);
        box-shadow: 0 0 0 100vmax rgba(0, 0, 0, 0.35);
        outline: 2px solid rgba(255, 255, 255, 0.9);
        pointer-events: none;
      }
      .hint {
        position: absolute;
        left: 0;
        right: 0;
        bottom: var(--kc-space-3);
        margin: 0;
        text-align: center;
        color: #fff;
        font-size: var(--kc-font-m);
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
        pointer-events: none;
      }
      .torch {
        position: absolute;
        top: var(--kc-space-2);
        right: var(--kc-space-2);
        width: 44px;
        height: 44px;
        display: grid;
        place-items: center;
        border: none;
        border-radius: 50%;
        background: rgba(0, 0, 0, 0.45);
        color: #fff;
        cursor: pointer;
        touch-action: manipulation;
        transition: transform var(--kc-duration-press) var(--kc-ease-out);
      }
      .torch:active {
        transform: scale(0.95);
      }
      .torch[aria-pressed="true"] {
        background: #fff;
        color: #000;
      }
      .problem {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--kc-space-2);
        padding: var(--kc-space-5);
        text-align: center;
        color: var(--kc-text-2);
        --mdc-icon-size: 32px;
      }
      .problem .title {
        margin: var(--kc-space-1) 0 0;
        color: var(--kc-text);
        font-size: var(--kc-font-l);
        font-weight: var(--kc-weight-medium);
        text-wrap: balance;
      }
      .problem .text {
        margin: 0 0 var(--kc-space-2);
        font-size: var(--kc-font-m);
        line-height: 1.45;
        max-width: 36ch;
        text-wrap: pretty;
      }
    `],s([y({type:Boolean})],h1.prototype,"active",2),s([c()],h1.prototype,"camera",2),s([c()],h1.prototype,"torch",2),s([J("video")],h1.prototype,"video",2);D("kc-scanner",h1);var l0=(V,H,C,L)=>{let r=Object.prototype.hasOwnProperty.call(V,"receiveMessage"),e=V.receiveMessage,M=!0,t=()=>{M&&(M=!1,r?V.receiveMessage=e:delete V.receiveMessage)};return V.receiveMessage=function(i){return M&&i.type==="command"&&(i.command==="bar_code/scan_result"?C(String(i.payload?.rawValue??"")):i.command==="bar_code/aborted"&&(t(),L(i.payload?.reason==="alternative_options"?"alternative_options":"canceled"))),e.call(V,i)},V.fireMessage({type:"bar_code/scan",payload:{title:H.title,description:H.description,...H.alternative?{alternative_option_label:H.alternative}:{}}}),{notify:i=>V.fireMessage({type:"bar_code/notify",payload:{message:i}}),close:()=>{M&&(t(),V.fireMessage({type:"bar_code/close"}))}}};var d9=(V,H)=>V.expires===H.expires?V.added_at.localeCompare(H.added_at):V.expires===null?1:H.expires===null?-1:V.expires.localeCompare(H.expires),v5=class{constructor(H){this.hass=H;this.state={status:"loading",products:new Map,packages:[]};this.listeners=new Set}setHass(H){this.hass=H}add(H){window.clearTimeout(this.releaseTimer),this.listeners.add(H),this.unsubscribe||this.start(),H(this.state)}remove(H){this.listeners.delete(H),!this.listeners.size&&(this.releaseTimer=window.setTimeout(()=>this.stop(),1e4))}retry(){this.stop(),this.set({...this.state,status:"loading",error:void 0}),this.start()}start(){this.unsubscribe=l3(this.hass,H=>{this.set({status:"ready",products:new Map(H.products.map(C=>[C.id,C])),packages:[...H.packages].sort(d9)})}),this.unsubscribe.catch(H=>{this.unsubscribe=void 0,this.set({...this.state,status:"error",error:F(H)})})}stop(){let H=this.unsubscribe;this.unsubscribe=void 0,H?.then(C=>C()).catch(()=>{})}set(H){this.state=H,this.listeners.forEach(C=>C(H))}},s5=new WeakMap,p9=V=>{let H=s5.get(V.connection);return H||(H=new v5(V),s5.set(V.connection,H)),H.setHass(V),H},X=class{constructor(H,C){this.host=H;this.getHass=C;this.state={status:"loading",products:new Map,packages:[]};this.connected=!1;this.listener=H=>{this.state=H,this.host.requestUpdate()};H.addController(this)}hostConnected(){this.connected=!0,this.attach()}hostDisconnected(){this.connected=!1,this.store?.remove(this.listener),this.store=void 0}hostUpdate(){this.attach()}retry(){this.store?.retry()}attach(){let H=this.getHass();if(!(!this.connected||!H)){if(this.store&&s5.get(H.connection)===this.store){this.store.setHass(H);return}this.store?.remove(this.listener),this.store=p9(H),this.store.add(this.listener)}}};var r1=["fridge","freezer","pantry"];var v0="kitchen-last-location",m9=()=>{let V=localStorage.getItem(v0);return V&&r1.includes(V)?V:"fridge"},_=class extends P{constructor(){super(...arguments);this.open=!1;this.mode="add";this.view="scan";this.typed="";this.saving=!1;this.readDates=!1;this.reading=!1;this.inventory=new X(this,()=>this.hass);this.busy=!1;this.showTypeView=()=>{this.view="type",this.focusNow("#barcode")}}start(C={}){if(this.mode=C.mode??"add",this.defaultLocation=C.location,this.result=void 0,this.error=void 0,this.hass&&f3(this.hass).then(r=>this.readDates=r),C.manual){this.startManual();return}let L=j2(this.hass);if(L)try{this.startNative(L);return}catch{}this.view="scan",this.open=!0}startNative(C){let L=this.mode==="add";this.native=l0(C,L?{title:"Scan to add",description:"Point the camera at the barcode on the package."}:{title:"Scan to use",description:"Scan a package you used up. Kitchen takes the one that expires first."},r=>{L?(this.native?.close(),this.native=void 0,this.open=!0,this.onBarcode(r)):this.useBarcode(r).then(e=>this.native?.notify(e.text))},r=>{this.native=void 0,r==="alternative_options"&&this.startManual()})}startManual(){let C=this.open;this.draft=this.newDraft(),this.view="confirm",this.open=!0,C&&this.focusNow("#name")}focusNow(C){this.performUpdate(),this.renderRoot.querySelector(C)?.focus()}newDraft(C){return{barcode:C,loading:!!C,name:"",location:this.defaultLocation??m9(),count:1,pieces:1,showPieces:!1,choice:"none"}}disconnectedCallback(){super.disconnectedCallback(),this.native?.close(),this.native=void 0}get products(){return this.inventory.state.products}productByBarcode(C){for(let L of this.products.values())if(L.barcode===C)return L}onBarcode(C){if(this.mode==="use"){this.useBarcode(C);return}this.view="confirm",this.lookup(C)}async lookup(C){let L=this.newDraft(C);this.draft=L,this.error=void 0;try{let r=await v3(this.hass,C);if(this.draft!==L)return;let{product:e,suggestion:M}=r,t=e??void 0;this.draft={...L,loading:!1,lookup:r,productId:t?.id,originalName:t?.name,pieces:t?.package_quantity??1,showPieces:!!(t?.package_quantity&&s1(t)),name:t?.name??M?.name??"",imageUrl:t?.image_url??M?.image_url??void 0,category:t?.category??M?.category??void 0,detail:[M?.brand,M?.quantity_text].filter(Boolean).join(", ")||void 0,location:this.defaultLocation??this.usualLocation(t)??(t?void 0:M?.location)??L.location}}catch{if(this.draft!==L)return;this.draft={...L,loading:!1,lookupFailed:!0}}this.loadSuggestion()}usualLocation(C){if(!C)return;let L=this.inventory.state.packages.find(e=>e.product_id===C.id);if(L)return L.location;let r=r1.filter(e=>C.shelf_life_days[e]!==void 0);return r.length===1?r[0]:void 0}async loadSuggestion(){let C=this.draft;if(!this.hass||!C)return;let L=C.productId?{productId:C.productId}:C.category?{category:C.category}:void 0;if(L)try{let r=await s3(this.hass,L,C.location),e=this.draft;if(!e||e.productId!==C.productId||e.category!==C.category||e.location!==C.location)return;let M=e.choice!=="none"&&e.choice!=="suggested";this.draft={...e,suggestion:r,choice:M?e.choice:r.expires?"suggested":"none"}}catch{}}async useBarcode(C){if(this.busy)return{ok:!1,text:""};this.busy=!0;try{let L=this.productByBarcode(C);if(!L)return this.showResult({ok:!1,text:"This barcode isn't in Kitchen yet"});let r=this.inventory.state.packages.find(o=>o.product_id===L.id);if(!r)return this.showResult({ok:!1,text:`No ${L.name} in stock`});let e=s1(L)&&r.quantity>1?1:void 0,{event_id:M}=await B1(this.hass,r.id,e),t=e?`${L.name}: used one, ${j(this.hass,r.quantity-1)} left`:`Used up ${L.name}`,i=this.undoAction([M]);return this.open||U({message:t,action:i}),this.showResult({ok:!0,text:t,undo:i.run})}catch{return this.showResult({ok:!1,text:"Couldn't use it. Try again."})}finally{this.busy=!1}}showResult(C){return this.result=C,C.ok||I("warning"),C}undoAction(C){return{text:"Undo",run:async()=>{try{let L=typeof C=="function"?await C():C;for(let r of L)await I1(this.hass,r);this.result?.undo&&(this.result={ok:!0,text:"Undone"})}catch(L){U({message:F(L)==="undo_conflict"?"Can't undo: it changed since":"Couldn't undo. Try again."})}}}}submitTyped(C){C.preventDefault();let L=this.typed.replace(/\s/g,"");if(L){if(this.mode==="use"){this.useBarcode(L),this.typed="";return}this.typed="",this.view="confirm",this.lookup(L)}}patch(C){this.draft={...this.draft,...C}}setLocation(C){this.draft?.location!==C&&(this.patch({location:C}),this.loadSuggestion())}expires(){let C=this.draft,L=q();switch(C.choice){case"suggested":return C.suggestion?.expires??null;case"3d":return E(i1(L,3));case"1w":return E(i1(L,7));case"1m":return E(t2(L,1));case"picked":return C.picked??null;case"photo":return C.photo?.expires??null;default:return null}}openDatePicker(){let C=this.dateInput;C&&(C.value=this.expires()??E(q()),U1(C))}onDateInputClick(C){U1(C.currentTarget)}onDatePicked(C){let L=C.target.value;L&&L!==this.expires()&&this.patch({choice:"picked",picked:L})}async onProductPhoto(C){try{let L=await G1(C);this.draft&&this.patch({ownPhoto:L})}catch{this.error="Couldn't open that photo. Try another one."}}async onPhoto(C){let L=C.target,r=L.files?.[0];if(L.value="",!(!r||!this.hass)){this.reading=!0,this.patch({photoMessage:void 0});try{let e=await l9(r),M=await q2(this.hass,e,this.draft?.name||void 0);M.expires?this.patch({choice:"photo",photo:{expires:M.expires,confidence:M.confidence}}):this.patch({photoMessage:"No date found on the photo. Pick it instead."})}catch(e){let M=F(e);M==="not_configured"&&(this.readDates=!1),this.patch({photoMessage:M==="read_failed"?"The AI couldn't read the photo. Pick the date instead.":"Couldn't read the photo. Pick the date instead."})}finally{this.reading=!1}}}async save(C){C.preventDefault();let L=this.draft;if(!L||!this.hass||this.saving)return;let r=L.name.trim();if(!r){this.error="Give it a name first.";return}this.saving=!0,this.error=void 0;try{let e=L.productId;if(!e&&!L.barcode){let d=x1(r);e=[...this.products.values()].find(m=>x1(m.name)===d)?.id}e&&L.originalName&&r!==L.originalName&&await L2(this.hass,e,{name:r});let{product:M,packages:t}=await x3(this.hass,{...e?{product_id:e}:{product:{name:r,...L.barcode?{barcode:L.barcode}:{},...L.imageUrl?{image_url:L.imageUrl}:{},...L.category?{category:L.category}:{}}},location:L.location,count:L.count,...L.showPieces?{quantity:L.pieces}:{},expires:this.expires()});localStorage.setItem(v0,L.location);let i=!1;if(L.ownPhoto)try{await D1(this.hass,M.id,L.ownPhoto)}catch{i=!0}I("success");let o=t.length,n=`Added ${o>1?`${o} \xD7 `:""}${M.name} to ${a1(L.location)}`+(i?". The photo didn't save; add it from the package.":""),a=this.hass,A=this.undoAction(()=>h3(a,t));L.barcode&&!j2(this.hass)?(this.result={ok:!0,text:n,undo:A.run},this.draft=void 0,this.view="scan"):(U({message:n,action:A}),this.close(),L.barcode&&this.start({mode:"add",location:this.defaultLocation}))}catch(e){this.error=F(e)==="invalid"||F(e)==="invalid_format"?"Kitchen didn't accept this. Check the name and date.":"Couldn't add it. Check the connection and try again."}finally{this.saving=!1}}close(){this.open=!1}onClosed(){this.open=!1,this.draft=void 0,this.result=void 0,this.typed=""}get heading(){return this.view==="confirm"?this.draft?.barcode?"Add food":"Add without barcode":this.view==="type"?"Type the barcode":this.mode==="use"?"Scan to use":"Scan to add"}render(){return p`<kc-sheet .open=${this.open} .heading=${this.heading} @closed=${this.onClosed}>
      ${this.open?this.view==="confirm"?this.renderConfirm():this.view==="type"?this.renderType():this.renderScan():l}
    </kc-sheet>`}renderResult(){if(!this.result)return p`<p class="result muted" role="status">
        ${this.mode==="use"?"Kitchen uses the package that expires first.":"Scan packages one after another."}
      </p>`;let C=this.result.undo;return p`<p class="result ${this.result.ok?"":"warn"}" role="status">
      ${S(this.result.ok?S2:w1)}
      <span class="result-text">${this.result.text}</span>
      ${C?p`<button type="button" class="btn undo" @click=${C}>Undo</button>`:l}
    </p>`}renderScan(){return p`
      <kc-scanner
        .active=${this.open&&this.view==="scan"}
        @barcode=${C=>this.onBarcode(C.detail.value)}
      ></kc-scanner>
      ${this.renderResult()}
      <div class="alt-actions">
        <button type="button" class="btn neutral" @click=${this.showTypeView}>
          ${S(r3)} Type barcode
        </button>
        ${this.mode==="add"?p`<button type="button" class="btn neutral" @click=${()=>this.startManual()}>
              ${S(n3)} No barcode
            </button>`:l}
      </div>
    `}renderType(){let C=l5(this.typed.replace(/\s/g,""));return p`<form class="type" @submit=${this.submitTyped}>
      <div class="field">
        <label for="barcode">Barcode</label>
        <input
          id="barcode"
          class="input"
          inputmode="numeric"
          autocomplete="off"
          enterkeyhint=${this.mode==="use"?"done":"search"}
          placeholder="Digits under the barcode"
          .value=${this.typed}
          @input=${L=>this.typed=L.target.value}
        />
      </div>
      ${this.mode==="use"?this.renderResult():l}
      <div class="row-actions">
        <button type="button" class="btn neutral" @click=${()=>this.view="scan"}>
          ${S(P1)} Use camera
        </button>
        <button type="submit" class="btn filled" ?disabled=${!C}>
          ${this.mode==="use"?"Use it":"Look up"}
        </button>
      </div>
    </form>`}renderConfirm(){let C=this.draft;if(!C)return l;let L=this.hass,r=this.expires(),e=C.lookup?.source,M=C.productId?this.inventory.state.packages.filter(d=>d.product_id===C.productId):[],t=e==="kitchen"?M.length?`${M.length} in stock`:"None in stock":e==="open_food_facts"?"From Open Food Facts":e==="upcitemdb"?"From UPCitemdb":void 0,i=q(),o=[["3d","3 days",E(i1(i,3))],["1w","1 week",E(i1(i,7))],["1m","1 month",E(t2(i,1))]],n=C.suggestion?.expires,a=C.choice==="suggested"&&C.suggestion?.basis==="learned"?"From the last time you added it":C.choice==="suggested"&&C.suggestion?.basis==="category"?"Usual for this kind of food":C.choice==="photo"&&C.photo?C.photo.confidence<.7?"Read from the photo. Check it against the package.":"Read from the photo":void 0,A={name:C.name,image_url:C.ownPhoto??C.imageUrl??null,category:C.category??null};return p`${C.barcode?p`<button
            slot="header-actions"
            type="button"
            class="btn header-btn"
            @click=${()=>{this.draft=void 0,this.view="scan"}}
          >
            ${S(P1)} Scan again
          </button>`:l}
      <form id="confirm" @submit=${this.save}>
        <div class="product">
          ${C.loading?p`<div class="thumb big skeleton"></div>`:W1(A,64,d=>this.onProductPhoto(d))}
          <div class="product-text">
            <div class="field">
              <label for="name">Name</label>
              <input
                id="name"
                class="input"
                autocomplete="off"
                autocapitalize="sentences"
                enterkeyhint="done"
                list=${C.barcode?l:"known-products"}
                placeholder=${C.loading?"Looking it up\u2026":""}
                .value=${C.name}
                ?disabled=${C.loading}
                @input=${d=>this.patch({name:d.target.value})}
              />
              ${C.barcode?l:p`<datalist id="known-products">
                    ${[...this.products.values()].map(d=>p`<option value=${d.name}></option>`)}
                  </datalist>`}
            </div>
            <p class="meta">
              ${C.loading?p`<span class="skeleton-line"></span>`:C.lookupFailed?"Lookup failed. Type the name and tap the picture to add a photo.":C.barcode&&e==="none"?"Not found in the product databases. Type the name and tap the picture to add a photo.":[C.detail,t].filter(Boolean).join(". ")}
            </p>
          </div>
        </div>

        <fieldset>
          <legend class="label">Where</legend>
          <div class="chips" role="radiogroup" aria-label="Where">
            ${r1.map(d=>p`<button
                  type="button"
                  class="chip"
                  role="radio"
                  aria-checked=${C.location===d?"true":"false"}
                  @click=${()=>this.setLocation(d)}
                >
                  ${o1[d]}
                </button>`)}
          </div>
        </fieldset>

        <fieldset>
          <legend class="label">Packages</legend>
          <div class="stepper" role="group" aria-label="Packages">
            ${B(_1,"One less",()=>this.patch({count:Math.max(1,C.count-1)}),"",C.count<=1)}
            <output aria-live="polite">${C.count}</output>
            ${B(T1,"One more",()=>this.patch({count:Math.min(99,C.count+1)}))}
          </div>
          ${C.showPieces||C.productId&&!s1(this.products.get(C.productId))?l:p`<button type="button" class="link" @click=${()=>this.patch({showPieces:!0})}>
                Pieces per package
              </button>`}
        </fieldset>

        ${C.showPieces?p`<fieldset>
              <legend class="label">Pieces per package</legend>
              <div class="stepper" role="group" aria-label="Pieces per package">
                ${B(_1,"One piece less",()=>this.patch({pieces:Math.max(1,C.pieces-1)}),"",C.pieces<=1)}
                <output aria-live="polite">${C.pieces}</output>
                ${B(T1,"One piece more",()=>this.patch({pieces:Math.min(999,C.pieces+1)}))}
              </div>
            </fieldset>`:l}

        <fieldset>
          <legend class="label">Expires</legend>
          <div class="chips" role="radiogroup" aria-label="Expires">
            ${n?p`<button
                  type="button"
                  class="chip"
                  role="radio"
                  aria-checked=${C.choice==="suggested"?"true":"false"}
                  @click=${()=>this.patch({choice:"suggested"})}
                >
                  ${C1(L,n)}
                </button>`:l}
            ${o.map(([d,m])=>p`<button
                  type="button"
                  class="chip"
                  role="radio"
                  aria-checked=${C.choice===d?"true":"false"}
                  @click=${()=>this.patch({choice:d})}
                >
                  ${m}
                </button>`)}
            <span class="date-chip">
              <button
                type="button"
                class="chip"
                role="radio"
                aria-checked=${C.choice==="picked"||C.choice==="photo"?"true":"false"}
                @click=${this.openDatePicker}
              >
                ${(C.choice==="picked"||C.choice==="photo")&&r?C1(L,r):"Pick date"}
              </button>
              <input
                id="date"
                type="date"
                tabindex="-1"
                aria-hidden="true"
                .value=${r??E(q())}
                @click=${this.onDateInputClick}
                @change=${this.onDatePicked}
                @blur=${this.onDatePicked}
              />
            </span>
            <button
              type="button"
              class="chip"
              role="radio"
              aria-checked=${C.choice==="none"?"true":"false"}
              @click=${()=>this.patch({choice:"none"})}
            >
              No date
            </button>
          </div>
          ${r||a?p`<p class="expiry-summary">
                ${r?p`<span>${P2(L,r)}</span>`:l}
                ${a?p`<span class="basis">${a}</span>`:l}
              </p>`:l}
          ${this.readDates?p`<button
                  type="button"
                  class="btn neutral photo-btn"
                  ?disabled=${this.reading}
                  @click=${()=>this.photoInput?.click()}
                >
                  ${this.reading?$1("Reading the date"):S(Z2)}
                  ${this.reading?"Reading the date\u2026":"Read date from photo"}
                </button>
                <input
                  id="photo"
                  type="file"
                  accept="image/*"
                  capture="environment"
                  hidden
                  @change=${this.onPhoto}
                />
                ${C.photoMessage?p`<p class="basis">${C.photoMessage}</p>`:l}`:l}
        </fieldset>
      </form>
      <div slot="footer" class="footer">
        ${this.error?p`<p class="notice error" role="alert">${S(w1)} ${this.error}</p>`:l}
        <button
          type="submit"
          form="confirm"
          class="btn filled big"
          ?disabled=${this.saving||C.loading||!C.name.trim()}
        >
          ${this.saving?"Adding\u2026":`Add ${C.count>1?`${C.count} `:""}to ${a1(C.location)}`}
        </button>
      </div>`}};_.styles=[N,$,w`
      :host {
        display: contents;
      }
      .result {
        display: flex;
        align-items: center;
        gap: var(--kc-space-2);
        min-height: 44px;
        margin: var(--kc-space-2) 0 0;
        font-size: var(--kc-font-m);
        color: var(--kc-text);
        --mdc-icon-size: 20px;
      }
      .result > :first-child {
        color: var(--kc-primary);
      }
      .result.warn > :first-child {
        color: var(--kc-soon);
      }
      .result-text {
        flex: 1;
        min-width: 0;
      }
      .result .undo {
        min-height: 40px;
        /* The label lines up with the buttons' right edge; the padding still takes taps. */
        margin: -8px calc(-1 * var(--kc-space-4)) -8px 0;
      }
      .result.muted {
        color: var(--kc-text-2);
      }
      .alt-actions,
      .row-actions {
        display: flex;
        flex-wrap: wrap;
        gap: var(--kc-space-2);
        margin-top: var(--kc-space-2);
      }
      .alt-actions .btn {
        flex: 1;
      }
      .row-actions {
        justify-content: space-between;
        margin-top: var(--kc-space-4);
      }
      .type .field {
        margin-top: var(--kc-space-1);
      }

      form#confirm {
        display: flex;
        flex-direction: column;
        gap: var(--kc-space-5);
      }
      .header-btn {
        min-height: 40px;
        padding: 0 var(--kc-space-3);
      }
      .product {
        display: flex;
        gap: var(--kc-space-4);
        align-items: flex-start;
      }
      .product > .thumb,
      .product > .photo-pick {
        margin-top: 20px;
      }
      /* Show the whole package here: this is where people check the scan found the right one. */
      .product .thumb img {
        object-fit: contain;
      }
      /* Known names still come up while typing; Chrome's extra arrow only adds noise. */
      #name::-webkit-calendar-picker-indicator {
        display: none !important;
      }
      .thumb.big {
        width: 64px;
        height: 64px;
      }
      .product-text {
        flex: 1;
        min-width: 0;
      }
      .meta {
        margin: var(--kc-space-1) 0 0;
        min-height: 18px;
        font-size: var(--kc-font-s);
        line-height: 1.5;
        color: var(--kc-text-2);
      }
      .skeleton,
      .skeleton-line {
        background: var(--kc-fill);
        animation: kc-pulse 1.2s ease-in-out infinite;
      }
      .skeleton-line {
        display: inline-block;
        width: 60%;
        height: 12px;
        border-radius: var(--kc-radius-s);
      }
      @keyframes kc-pulse {
        50% {
          opacity: 0.5;
        }
      }
      fieldset {
        margin: 0;
        padding: 0;
        border: none;
        min-width: 0;
      }
      legend {
        padding: 0;
        margin-bottom: var(--kc-space-2);
      }
      .link {
        display: block;
        margin-top: var(--kc-space-2);
        padding: var(--kc-space-1) 0;
        border: none;
        background: none;
        color: var(--kc-primary);
        font: inherit;
        font-size: var(--kc-font-s);
        cursor: pointer;
      }
      .stepper {
        display: inline-flex;
        align-items: center;
        gap: var(--kc-space-1);
        border: 1px solid var(--kc-outline);
        border-radius: var(--kc-radius-pill);
      }
      .stepper output {
        min-width: 2ch;
        text-align: center;
        font-size: var(--kc-font-l);
        font-weight: var(--kc-weight-medium);
        font-variant-numeric: tabular-nums;
      }
      .date-chip {
        position: relative;
        display: inline-flex;
      }
      .date-chip input {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        margin: 0;
        opacity: 0;
        border: none;
        padding: 0;
        /* 16px stops iOS from zooming when the picker opens. */
        font-size: 16px;
        cursor: pointer;
        -webkit-appearance: none;
        appearance: none;
      }
      .expiry-summary {
        display: flex;
        flex-direction: column;
        gap: 2px;
        margin: var(--kc-space-3) 0 0;
        font-size: var(--kc-font-m);
      }
      .basis {
        margin: 0;
        font-size: var(--kc-font-s);
        color: var(--kc-text-2);
      }
      .photo-btn {
        margin-top: var(--kc-space-3);
      }
      .footer {
        display: flex;
        flex-direction: column;
        gap: var(--kc-space-3);
        width: 100%;
      }
      .footer .notice {
        margin: 0;
      }
      .footer .btn {
        width: 100%;
      }
      @media (prefers-reduced-motion: reduce) {
        .skeleton,
        .skeleton-line {
          animation: none;
        }
      }
    `],s([y({attribute:!1})],_.prototype,"hass",2),s([c()],_.prototype,"open",2),s([c()],_.prototype,"mode",2),s([c()],_.prototype,"view",2),s([c()],_.prototype,"draft",2),s([c()],_.prototype,"typed",2),s([c()],_.prototype,"saving",2),s([c()],_.prototype,"error",2),s([c()],_.prototype,"result",2),s([c()],_.prototype,"readDates",2),s([c()],_.prototype,"reading",2),s([J("#date")],_.prototype,"dateInput",2),s([J("#photo")],_.prototype,"photoInput",2);var l9=async V=>{let H=await r5(V,1600);return H.slice(H.indexOf(",")+1)};D("kitchen-add-flow",_);var F2=(V,H,C)=>{let L=new Map;for(let r of V){let e=[r.product_id,r.location,r.expires??"",r.opened?"o":""].join("|"),M=L.get(e);M||(M={key:e,product:H.get(r.product_id),location:r.location,expires:r.expires,opened:r.opened,packages:[],quantity:0,status:$3(r.expires,C)},L.set(e,M)),M.packages.push(r),M.quantity+=r.quantity}return[...L.values()]},s0=(V,H,C)=>{let L=x1(C.trim());return V.filter(r=>(H==="all"||r.location===H)&&(!L||x1(r.product?.name??"").includes(L)||(r.product?.barcode??"").includes(L)))},x0=V=>{let H=[{id:"expired",title:"Expired",groups:[]},{id:"soon",title:"Use soon",groups:[]},{id:"later",title:"Later",groups:[]},{id:"none",title:"No date",groups:[]}],C={expired:0,today:1,soon:1,ok:2,none:3};for(let L of V)H[C[L.status]].groups.push(L);return H.filter(L=>L.groups.length)};var Y=class extends P{constructor(){super(...arguments);this.open=!1;this.savingPhoto=!1;this.amount="";this.inventory=new X(this,()=>this.hass);this.useUp=()=>this.act("use",C=>B1(this.hass,C.id),`Used up ${this.name()}`);this.discard=()=>this.act("discard",C=>c3(this.hass,C.id),`Threw away ${this.name()}`);this.markOpened=()=>this.act("open",C=>S3(this.hass,C.id),`Marked ${this.name()} as opened`)}show(C){this.groupKey=C.key,this.follow=void 0,this.last=C,this.error=void 0,this.amount="",this.open=!0}get group(){if(!this.groupKey)return;let{packages:C,products:L}=this.inventory.state,r=new Set(this.last?.packages.map(i=>i.id)),e=F2(C,L,this.warningDays),t=(this.follow?e.find(i=>i.packages.some(o=>o.id===this.follow)):void 0)??e.find(i=>i.key===this.groupKey)??e.find(i=>i.packages.some(o=>r.has(o.id)));return t&&(this.groupKey=t.key,this.last=t),t}editProduct(C){this.open=!1,this.dispatchEvent(new CustomEvent("kitchen-edit-product",{detail:{productId:C},bubbles:!0,composed:!0}))}async onPhoto(C){let L=this.group?.product;if(!(!L||!this.hass||this.savingPhoto)){this.savingPhoto=!0,this.error=void 0;try{await D1(this.hass,L.id,await G1(C)),I("success"),U({message:`Saved the photo of ${L.name}`})}catch{this.error="Couldn't save the photo. Try again."}finally{this.savingPhoto=!1}}}async act(C,L,r){let e=this.group?.packages[0];if(!e||!this.hass||this.busy)return;this.busy=C,this.error=void 0,this.follow=e.id;let M=this.hass;try{let{event_id:t}=await L(e);I("success"),U({message:r,action:{text:"Undo",run:()=>I1(M,t).catch(i=>U({message:F(i)==="undo_conflict"?"Can't undo: it changed since":"Couldn't undo. Try again."}))}})}catch(t){I("failure"),this.error=F(t)==="not_found"?"This package is gone. Someone else may have used it.":"That didn't work. Check the connection and try again."}finally{this.busy=void 0}}name(){return this.group?.product?.name??"it"}useSome(C){let L=this.group?.product?.unit??"pcs";return this.act("some",r=>B1(this.hass,r.id,C),`Used ${j(this.hass,C)} ${L} of ${this.name()}`)}move(C){if(this.group?.location!==C)return this.act("move",L=>Z3(this.hass,L.id,C),`Moved ${this.name()} to ${a1(C)}`)}setExpiry(C){if(this.group?.expires!==C)return this.act("date",L=>O2(this.hass,L.id,{expires:C}),C?`${this.name()} now expires ${C1(this.hass,C)}`:`Removed the date from ${this.name()}`)}setQuantity(C){if(!(C<=0))return this.act("quantity",L=>O2(this.hass,L.id,{quantity:C}),`${this.name()}: ${i2(this.hass,this.group?.product,C)||"1 pcs"} left`)}openDatePicker(){let C=this.dateInput;C&&(C.value=this.group?.expires??E(q()),U1(C))}onDatePicked(C){let L=C.target.value;L&&L!==this.group?.expires&&this.setExpiry(L)}render(){let C=this.open?this.group:void 0,L=C??this.last;return p`<kc-sheet
      .open=${this.open&&!!C}
      .heading=${L?.product?.name??""}
      @closed=${()=>{this.open=!1,this.groupKey=void 0,this.last=void 0}}
    >
      ${L?this.renderBody(L):l}
    </kc-sheet>`}renderBody(C){let L=this.hass,r=C.product,e=C.packages[0],M=C.packages.length,t=s1(r),i=q(),o=T2(L,e.added_by),n=i2(L,r,e.quantity),a=[o1[C.location],M>1?`${M} packages`:void 0,n||void 0].filter(Boolean).join(", ");return p`
      <div class="summary">
        ${W1(r,56,A=>this.onPhoto(A),this.savingPhoto)}
        <div>
          <p class="status status-${C.status}">${P2(L,C.expires)}</p>
          <p class="meta">${a}</p>
        </div>
      </div>
      ${M>1?p`<p class="hint">Actions apply to one package at a time.</p>`:l}

      <div class="main-actions">
        <button type="button" class="btn filled big" ?disabled=${!!this.busy} @click=${this.useUp}>
          ${S(W5)} Used up
        </button>
        ${t&&e.quantity>1?p`<button
              type="button"
              class="btn tonal big"
              ?disabled=${!!this.busy}
              @click=${()=>this.useSome(1)}
            >
              ${S(_1)} Use one
            </button>`:l}
        <button type="button" class="btn outlined big danger" ?disabled=${!!this.busy} @click=${this.discard}>
          ${S(V2)} Thrown away
        </button>
      </div>
      ${t?l:p`<form
            class="use-some"
            @submit=${A=>{A.preventDefault();let d=Number(this.amount.replace(",","."));d>0&&this.useSome(d).then(()=>this.amount="")}}
          >
            <div class="field">
              <label for="amount">Use some (${r?.unit})</label>
              <input
                id="amount"
                class="input"
                inputmode="decimal"
                enterkeyhint="done"
                autocomplete="off"
                placeholder=${j(L,Math.round(e.quantity/2))}
                .value=${this.amount}
                @input=${A=>this.amount=A.target.value}
              />
            </div>
            <button type="submit" class="btn neutral" ?disabled=${!(Number(this.amount.replace(",","."))>0)}>
              Use
            </button>
          </form>`}
      ${this.error?p`<p class="notice error" role="alert">${S(w1)} ${this.error}</p>`:l}

      <section>
        ${C.opened?p`<h3>Opened</h3>`:l}
        ${C.opened?p`<p class="value">
              ${S(Q2)}
              ${J2(L,C.opened).replace(/^./,A=>A.toUpperCase())}
            </p>`:p`<button type="button" class="btn neutral" ?disabled=${!!this.busy} @click=${this.markOpened}>
              ${S(Q2)} Mark as opened
            </button>`}
      </section>

      <section>
        <h3 id="where">Where</h3>
        <div class="chips" role="radiogroup" aria-labelledby="where">
          ${r1.map(A=>p`<button
                type="button"
                class="chip"
                role="radio"
                aria-checked=${C.location===A?"true":"false"}
                @click=${()=>this.move(A)}
              >
                ${o1[A]}
              </button>`)}
        </div>
      </section>

      <section>
        <h3 id="date-label">Change date</h3>
        <div class="chips" role="group" aria-labelledby="date-label">
          <button type="button" class="chip" @click=${()=>this.setExpiry(E(i1(i,3)))}>3 days</button>
          <button type="button" class="chip" @click=${()=>this.setExpiry(E(i1(i,7)))}>1 week</button>
          <button type="button" class="chip" @click=${()=>this.setExpiry(E(t2(i,1)))}>1 month</button>
          <span class="date-chip">
            <button type="button" class="chip" @click=${this.openDatePicker}>Pick date</button>
            <input
              id="date"
              type="date"
              tabindex="-1"
              aria-hidden="true"
              .value=${this.group?.expires??E(q())}
              @click=${A=>U1(A.currentTarget)}
              @change=${this.onDatePicked}
              @blur=${this.onDatePicked}
            />
          </span>
          ${C.expires?p`<button type="button" class="chip" @click=${()=>this.setExpiry(null)}>No date</button>`:l}
        </div>
      </section>

      <section>
        <h3 id="qty-label">${t&&C.packages.length>1?"Pieces in this package":"Amount left"}</h3>
        ${t?p`<div class="stepper" role="group" aria-labelledby="qty-label">
              ${B(_1,"One less",()=>this.setQuantity(e.quantity-1),"",e.quantity<=1)}
              <output aria-live="polite">${j(L,e.quantity)}</output>
              ${B(T1,"One more",()=>this.setQuantity(e.quantity+1))}
            </div>`:p`<p class="value">${n}</p>`}
      </section>

      ${r?p`<button type="button" class="btn neutral edit-product" @click=${()=>this.editProduct(r.id)}>
            Edit product details
          </button>`:l}

      <p class="provenance">
        Added ${o?`by ${o} `:""}${J2(L,e.added_at.slice(0,10))}${r?.barcode?p`<br />Barcode <span class="mono">${r.barcode}</span>`:l}${r?.image_origin?p`<br /><a href=${r.image_origin} target="_blank" rel="noreferrer"
                >Photo from Open Food Facts, licensed CC BY-SA 3.0</a
              >`:l}
      </p>
    `}};Y.styles=[N,$,w`
      :host {
        display: contents;
      }
      .summary {
        display: flex;
        gap: var(--kc-space-4);
        align-items: center;
      }
      .summary p {
        margin: 0;
      }
      .status {
        font-size: var(--kc-font-l);
        font-weight: var(--kc-weight-medium);
        line-height: 1.35;
      }
      .status-ok,
      .status-none {
        color: var(--kc-text);
      }
      .meta {
        margin-top: 2px !important;
        font-size: var(--kc-font-m);
        color: var(--kc-text-2);
      }
      .hint {
        margin: var(--kc-space-3) 0 0;
        font-size: var(--kc-font-s);
        color: var(--kc-text-2);
      }
      .main-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--kc-space-2);
        margin-top: var(--kc-space-5);
      }
      .main-actions .btn {
        padding: 0 var(--kc-space-3);
        white-space: nowrap;
      }
      .main-actions .btn:first-child:nth-last-child(3) {
        grid-column: 1 / -1;
      }
      .use-some {
        display: flex;
        align-items: flex-end;
        gap: var(--kc-space-2);
        margin-top: var(--kc-space-4);
      }
      .use-some .field {
        flex: 1;
      }
      .use-some .btn {
        min-height: 48px;
      }
      .notice {
        margin: var(--kc-space-4) 0 0;
      }
      section {
        margin-top: var(--kc-space-6);
      }
      h3 {
        margin: 0 0 var(--kc-space-2);
        font-size: var(--kc-font-s);
        font-weight: var(--kc-weight-medium);
        color: var(--kc-text-2);
      }
      .value {
        display: flex;
        align-items: center;
        gap: var(--kc-space-2);
        margin: 0;
        min-height: 40px;
        font-size: var(--kc-font-m);
        --mdc-icon-size: 20px;
      }
      .value > :first-child {
        color: var(--kc-text-2);
      }
      .stepper {
        display: inline-flex;
        align-items: center;
        gap: var(--kc-space-1);
        border: 1px solid var(--kc-outline);
        border-radius: var(--kc-radius-pill);
      }
      .stepper output {
        min-width: 3ch;
        text-align: center;
        font-size: var(--kc-font-l);
        font-weight: var(--kc-weight-medium);
        font-variant-numeric: tabular-nums;
      }
      .date-chip {
        position: relative;
        display: inline-flex;
      }
      .date-chip input {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        margin: 0;
        opacity: 0;
        border: none;
        padding: 0;
        /* 16px stops iOS from zooming when the picker opens. */
        font-size: 16px;
        cursor: pointer;
        -webkit-appearance: none;
        appearance: none;
      }
      .edit-product {
        margin-top: var(--kc-space-6);
      }
      .provenance {
        margin: var(--kc-space-6) 0 0;
        padding-top: var(--kc-space-4);
        border-top: 1px solid var(--kc-divider);
        font-size: var(--kc-font-s);
        line-height: 1.6;
        color: var(--kc-text-2);
        user-select: text;
      }
      .provenance a {
        color: inherit;
      }
      .mono {
        font-family: var(--ha-font-family-code, ui-monospace, monospace);
        font-variant-numeric: tabular-nums;
      }
    `],s([y({attribute:!1})],Y.prototype,"hass",2),s([y({type:Number,attribute:!1})],Y.prototype,"warningDays",2),s([c()],Y.prototype,"open",2),s([c()],Y.prototype,"busy",2),s([c()],Y.prototype,"error",2),s([c()],Y.prototype,"savingPhoto",2),s([c()],Y.prototype,"amount",2),s([J("#date")],Y.prototype,"dateInput",2);D("kitchen-package-sheet",Y);var u0=[["dairy","Dairy"],["cheese","Cheese"],["meat","Meat"],["fish","Fish"],["eggs","Eggs"],["vegetables","Vegetables"],["fruit","Fruit"],["bread","Bread"],["leftovers","Leftovers"],["ready_meals","Ready meals"],["drinks","Drinks"],["frozen","Frozen food"],["sweets","Sweets"],["sauces","Sauces"],["pantry","Pantry staples"]],v9=[["pcs","Pieces"],["g","Grams"],["kg","Kilograms"],["ml","Millilitres"],["l","Litres"]],x5=V=>({name:V?.name??"",barcode:V?.barcode??"",category:V?.category??"",unit:V?.unit??"pcs",packageQuantity:V?.package_quantity?String(V.package_quantity):"1"}),s9={open_food_facts:"Found in Open Food Facts",upcitemdb:"Found in UPCitemdb",ai:"Read by AI",manual:"Added by hand"},x9=V=>/openfoodfacts\.org$/.test(new URL(V).hostname)?"Photo from Open Food Facts, licensed CC BY-SA 3.0":`Photo from ${new URL(V).hostname}`,e1=class extends P{constructor(){super(...arguments);this.open=!1;this.details=x5();this.confirmDelete=!1;this.inventory=new X(this,()=>this.hass)}show(C){let L=this.inventory.state.products.get(C);this.productId=C,this.details=x5(L),this.confirmDelete=!1,this.error=void 0,this.open=!0}get product(){return this.productId?this.inventory.state.products.get(this.productId):void 0}changes(C){let L=this.details,r=Number(L.packageQuantity.replace(",",".")),e={};return L.name.trim()!==C.name&&(e.name=L.name.trim()),(L.barcode.trim()||null)!==C.barcode&&(e.barcode=L.barcode.trim()||null),(L.category||null)!==C.category&&(e.category=L.category||null),L.unit!==C.unit&&(e.unit=L.unit),r>0&&(r===1?null:r)!==(C.package_quantity??null)&&(e.package_quantity=r===1?null:r),e}async saveDetails(C){C.preventDefault();let L=this.product;if(!L||!this.hass||this.busy)return;if(!this.details.name.trim()){this.error="Give it a name first.";return}let r=this.changes(L);if(Object.keys(r).length){this.busy="details",this.error=void 0;try{let{product:e}=await L2(this.hass,L.id,r);this.details=x5(e),I("success"),U({message:`Saved ${e.name}`})}catch(e){this.error=F(e)==="invalid"&&r.barcode?"Another product already has this barcode.":"Couldn't save the changes. Try again."}finally{this.busy=void 0}}}setDetail(C,L){this.details={...this.details,[C]:L.target.value}}async onPhoto(C){let L=this.product;if(!(!L||!this.hass||this.busy)){this.busy="photo",this.error=void 0;try{await D1(this.hass,L.id,await G1(C)),I("success"),U({message:`Saved the photo of ${L.name}`})}catch{this.error="Couldn't save the photo. Try again."}finally{this.busy=void 0}}}async removePhoto(){let C=this.product;if(!(!C||!this.hass||this.busy)){this.busy="photo",this.error=void 0;try{await L2(this.hass,C.id,{image_url:null})}catch{this.error="Couldn't remove the photo. Try again."}finally{this.busy=void 0}}}async delete(){let C=this.product;if(!(!C||!this.hass||this.busy)){this.busy="delete",this.error=void 0;try{this.last=C,await u3(this.hass,C.id),I("success"),this.open=!1,U({message:`Deleted ${C.name}`})}catch(L){this.error=F(L)==="in_stock"?"Use up or throw away its packages first.":"Couldn't delete it. Try again."}finally{this.busy=void 0,this.confirmDelete=!1}}}render(){let C=this.open?this.product:void 0,L=C??this.last;return p`<kc-sheet
      .open=${this.open&&!!C}
      .heading=${L?.name??""}
      @closed=${()=>{this.open=!1,this.productId=void 0,this.last=void 0}}
    >
      ${L?this.renderBody(L):l}
    </kc-sheet>`}renderBody(C){let L=this.inventory.state.packages.filter(M=>M.product_id===C.id),r=r1.filter(M=>C.shelf_life_days[M]!==void 0),e=r1.map(M=>[M,L.filter(t=>t.location===M).length]).filter(([,M])=>M>0).map(([M,t])=>`${t} in the ${M}`);return p`
      <div class="summary">
        ${W1(C,56,M=>this.onPhoto(M),this.busy==="photo")}
        <div>
          <p class="stock">${e.length?e.join(", "):"None in stock"}</p>
          ${C.image_url?p`<button type="button" class="link" ?disabled=${!!this.busy} @click=${this.removePhoto}>
                Remove photo
              </button>`:p`<p class="meta">Tap the picture to add a photo.</p>`}
        </div>
      </div>

      <form class="details" @submit=${this.saveDetails}>
        <div class="field">
          <label for="product-name" class="label">Name</label>
          <input
            id="product-name"
            class="input"
            autocomplete="off"
            autocapitalize="sentences"
            .value=${this.details.name}
            @input=${M=>this.setDetail("name",M)}
          />
        </div>
        <div class="field">
          <label for="product-barcode" class="label">Barcode</label>
          <input
            id="product-barcode"
            class="input mono"
            inputmode="numeric"
            autocomplete="off"
            .value=${this.details.barcode}
            @input=${M=>this.setDetail("barcode",M)}
          />
        </div>
        <div class="field-row">
          <div class="field">
            <label for="product-category" class="label">Kind of food</label>
            <select
              id="product-category"
              class="input"
              .value=${this.details.category}
              @change=${M=>this.setDetail("category",M)}
            >
              <option value="">Not set</option>
              ${u0.map(([M,t])=>p`<option value=${M} ?selected=${this.details.category===M}>${t}</option>`)}
              ${this.details.category&&!u0.some(([M])=>M===this.details.category)?p`<option value=${this.details.category} selected>${this.details.category}</option>`:l}
            </select>
          </div>
          <div class="field">
            <label for="product-unit" class="label">Counted in</label>
            <select
              id="product-unit"
              class="input"
              .value=${this.details.unit}
              @change=${M=>this.setDetail("unit",M)}
            >
              ${v9.map(([M,t])=>p`<option value=${M} ?selected=${this.details.unit===M}>${t}</option>`)}
            </select>
          </div>
        </div>
        <div class="field">
          <label for="product-quantity" class="label">
            ${this.details.unit==="pcs"?"Pieces per package":`Amount per package (${this.details.unit})`}
          </label>
          <input
            id="product-quantity"
            class="input"
            inputmode="decimal"
            autocomplete="off"
            .value=${this.details.packageQuantity}
            @input=${M=>this.setDetail("packageQuantity",M)}
          />
        </div>
        <button
          type="submit"
          class="btn tonal"
          ?disabled=${!!this.busy||!Object.keys(this.changes(C)).length}
        >
          Save changes
        </button>
      </form>

      ${this.error?p`<p class="notice error" role="alert">${S(w1)} ${this.error}</p>`:l}

      <section class="danger-zone">
        ${L.length?p`<p class="meta">To delete ${C.name}, use up or throw away what's in stock first.</p>`:this.confirmDelete?p`<p class="meta">Delete ${C.name}, its photo and its history?</p>
                <div class="confirm-row">
                  <button type="button" class="btn neutral" @click=${()=>this.confirmDelete=!1}>
                    Keep it
                  </button>
                  <button type="button" class="btn danger" ?disabled=${!!this.busy} @click=${this.delete}>
                    ${S(V2)} Delete
                  </button>
                </div>`:p`<button type="button" class="btn outlined danger-text" @click=${()=>this.confirmDelete=!0}>
                ${S(V2)} Delete product
              </button>`}
      </section>

      <p class="provenance">
        ${s9[C.source]??"Added by hand"}
        ${r.map(M=>p`<br />Keeps about ${j(this.hass,C.shelf_life_days[M])} days in
              ${a1(M)}`)}
        ${C.image_origin?p`<br /><a href=${C.image_origin} target="_blank" rel="noreferrer"
                >${x9(C.image_origin)}</a
              >`:l}
      </p>
    `}};e1.styles=[N,$,w`
      .summary {
        display: flex;
        gap: var(--kc-space-4);
        align-items: center;
      }
      .summary p {
        margin: 0;
      }
      .stock {
        font-size: var(--kc-font-m);
        color: var(--kc-text);
      }
      .meta {
        margin: 0;
        font-size: var(--kc-font-s);
        color: var(--kc-text-2);
      }
      .link {
        padding: 4px 0;
        border: none;
        background: none;
        color: var(--kc-primary);
        font: inherit;
        font-size: var(--kc-font-s);
        cursor: pointer;
      }
      .details {
        margin-top: var(--kc-space-6);
        display: grid;
        gap: var(--kc-space-4);
        justify-items: stretch;
      }
      .details > .btn {
        justify-self: start;
      }
      .field-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--kc-space-3);
      }
      .field {
        min-width: 0;
      }
      .label {
        display: block;
        margin-bottom: var(--kc-space-2);
        font-size: var(--kc-font-s);
        color: var(--kc-text-2);
      }
      select.input {
        width: 100%;
      }
      .danger-zone {
        margin-top: var(--kc-space-6);
        display: grid;
        gap: var(--kc-space-3);
        justify-items: start;
      }
      .confirm-row {
        display: flex;
        gap: var(--kc-space-3);
      }
      .danger-text {
        color: var(--kc-expired);
      }
      .provenance {
        margin: var(--kc-space-6) 0 0;
        padding-top: var(--kc-space-4);
        border-top: 1px solid var(--kc-divider);
        font-size: var(--kc-font-s);
        line-height: 1.6;
        color: var(--kc-text-2);
        user-select: text;
      }
      .provenance a {
        color: inherit;
      }
      .mono {
        font-family: var(--ha-font-family-code, ui-monospace, monospace);
        font-variant-numeric: tabular-nums;
      }
    `],s([y({attribute:!1})],e1.prototype,"hass",2),s([c()],e1.prototype,"open",2),s([c()],e1.prototype,"productId",2),s([c()],e1.prototype,"details",2),s([c()],e1.prototype,"busy",2),s([c()],e1.prototype,"confirmDelete",2),s([c()],e1.prototype,"error",2);D("kitchen-product-sheet",e1);var u5=50,M1=class extends P{constructor(){super(...arguments);this.narrow=!1;this.events=[];this.status="loading";this.more=!1;this.loadingMore=!1;this.users=new Map;this.inventory=new X(this,()=>this.hass)}connectedCallback(){super.connectedCallback(),this.status="loading",this.events=[]}willUpdate(){let C=this.inventory.state.packages;if(this.hass&&C!==this.lastPackages){let L=this.lastPackages===void 0;this.lastPackages=C,window.clearTimeout(this.refreshTimer),this.refreshTimer=window.setTimeout(()=>this.load(),L?0:300)}}firstUpdated(){this.loadUsers()}async loadUsers(){if(this.hass?.user?.is_admin)try{let C=await this.hass.callWS({type:"config/auth/list"});this.users=new Map(C.map(L=>[L.id,L.name]))}catch{}}async load(){if(this.hass)try{let C=Math.max(u5,this.events.length),{events:L}=await g2(this.hass,C);this.events=L,this.more=L.length===C,this.status="ready"}catch{this.events.length||(this.status="error")}}async loadMore(){let C=this.events[this.events.length-1];if(!(!this.hass||!C||this.loadingMore)){this.loadingMore=!0;try{let{events:L}=await g2(this.hass,u5,C.id);this.events=[...this.events,...L],this.more=L.length===u5}finally{this.loadingMore=!1}}}who(C){return C.user_id?T2(this.hass,C.user_id)??this.users.get(C.user_id)??"Someone":"Automation"}describe(C,L){let r=L?.name??"Something",{before:e,after:M}=C;switch(C.type){case"added":return`Added ${r} to ${a1(M?.location??"fridge")}`;case"used":{if(M&&e){let t=e.quantity-M.quantity;return`Used ${j(this.hass,t)} ${L?.unit??"pcs"} of ${r}`}return`Used up ${r}`}case"discarded":return`Threw away ${r}`;case"moved":return`Moved ${r} to ${a1(M?.location??"fridge")}`;case"opened":return`Opened ${r}`;case"edited":return M?.expires&&M.expires!==e?.expires?`Changed the date of ${r} to ${C1(this.hass,M.expires)}`:M&&e&&M.quantity!==e.quantity?`Changed ${r} to ${j(this.hass,M.quantity)} ${L?.unit??"pcs"}`:`Changed ${r}`;default:return r}}dayTitle(C){let L=q();return C===E(L)?"Today":C===E(i1(L,-1))?"Yesterday":C1(this.hass,C,!0)}render(){if(this.status==="loading")return p`<div class="content center">${$1("Loading history")}</div>`;if(this.status==="error")return p`<div class="content center">
        <p class="title">Couldn't load the history</p>
        <button type="button" class="btn neutral" @click=${()=>this.load()}>Try again</button>
      </div>`;if(!this.events.length)return p`<div class="content center">
        <p class="title">No history yet</p>
        <p class="empty-text">Everything added, used, moved or thrown away shows up here.</p>
      </div>`;let C=this.inventory.state.products,L=new Map;for(let r of this.events){let e=new Date(r.at),M=E(e);L.has(M)||L.set(M,[]),L.get(M).push(r)}return p`<div class="content">
      ${[...L].map(([r,e])=>p`<section>
          <h2>${this.dayTitle(r)}</h2>
          <ul class="card">
            ${e.map(M=>{let t=C.get(M.product_id);return p`<li class="event ${M.undone?"undone":""} type-${M.type}">
                ${E1(t,40)}
                <div class="text">
                  <span class="what">${this.describe(M,t)}</span>
                  <span class="when"
                    >${this.who(M)}, ${W3(this.hass,new Date(M.at))}${M.undone?p`, <span class="undone-label">undone</span>`:l}</span
                  >
                </div>
              </li>`})}
          </ul>
        </section>`)}
      ${this.more?p`<div class="more">
            <button type="button" class="btn neutral" ?disabled=${this.loadingMore} @click=${this.loadMore}>
              ${this.loadingMore?"Loading\u2026":"Show older"}
            </button>
          </div>`:l}
    </div>`}};M1.styles=[N,$,w`
      :host {
        display: block;
      }
      .content {
        max-width: 880px;
        margin: 0 auto;
        padding: var(--kc-space-2) var(--kc-space-3) var(--kc-space-8);
      }
      :host(:not([narrow])) .content {
        padding: var(--kc-space-4) var(--kc-space-6) var(--kc-space-8);
      }
      .center {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--kc-space-2);
        padding-top: var(--kc-space-8);
        text-align: center;
      }
      .title {
        margin: 0;
        font-size: var(--kc-font-l);
        font-weight: var(--kc-weight-medium);
      }
      .empty-text {
        margin: 0;
        color: var(--kc-text-2);
        font-size: var(--kc-font-m);
      }
      h2 {
        margin: var(--kc-space-5) 0 var(--kc-space-2) var(--kc-space-2);
        font-size: var(--kc-font-m);
        font-weight: var(--kc-weight-medium);
      }
      .card {
        list-style: none;
        margin: 0;
        padding: 0;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border: var(--ha-card-border-width, 1px) solid
          var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        border-radius: var(--ha-card-border-radius, var(--kc-radius-l));
        overflow: hidden;
      }
      .event {
        display: flex;
        align-items: center;
        gap: var(--kc-space-3);
        min-height: 60px;
        padding: var(--kc-space-2) var(--kc-space-4);
      }
      .event + .event {
        border-top: 1px solid var(--kc-divider);
      }
      .text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .what {
        font-size: var(--kc-font-m);
        line-height: 1.35;
      }
      .when {
        font-size: var(--kc-font-s);
        color: var(--kc-text-2);
        font-variant-numeric: tabular-nums;
      }
      .undone .what {
        text-decoration: line-through;
        color: var(--kc-text-2);
      }
      .more {
        display: flex;
        justify-content: center;
        margin-top: var(--kc-space-4);
      }
    `],s([y({attribute:!1})],M1.prototype,"hass",2),s([y({type:Boolean,reflect:!0})],M1.prototype,"narrow",2),s([c()],M1.prototype,"events",2),s([c()],M1.prototype,"status",2),s([c()],M1.prototype,"more",2),s([c()],M1.prototype,"loadingMore",2),s([c()],M1.prototype,"users",2);D("kitchen-history-view",M1);var Z0="kitchen-panel-tab",p1=class extends P{constructor(){super(...arguments);this.narrow=!1;this.tab=sessionStorage.getItem(Z0)||"all";this.query="";this.inventory=new X(this,()=>this.hass);this.openGroup=C=>this.sheet.show(C);this.quickUse=C=>z3(this.hass,C)}connectedCallback(){super.connectedCallback(),this.toggleAttribute("own-safe-area",!this.parentElement?.style.paddingBottom),B3(this,["ha-menu-button","ha-icon-button","ha-svg-icon","ha-spinner"])}get view(){let C=this.route?.path??"";return C.startsWith("/history")?"history":C.startsWith("/products")?"products":"inventory"}go(C){E3(`${this.route?.prefix??"/kitchen"}${C}`)}setTab(C){this.tab=C,sessionStorage.setItem(Z0,C)}get flow(){return this.renderRoot.querySelector("kitchen-add-flow")}get sheet(){return this.renderRoot.querySelector("kitchen-package-sheet")}scan(C){this.flow.start({mode:C,location:this.tab==="all"?void 0:this.tab})}addManually(){this.flow.start({manual:!0,location:this.tab==="all"?void 0:this.tab})}get productSheet(){return this.renderRoot.querySelector("kitchen-product-sheet")}disconnectedCallback(){super.disconnectedCallback(),X2(0)}updated(C){let L=this.renderRoot.querySelector(".bottom-bar");X2(L?L.offsetHeight:0),C.has("route")&&this.view!=="inventory"&&this.renderRoot.querySelector("main")?.scrollTo({top:0})}render(){let C=this.view,L=C!=="inventory",r=this.inventory.state.packages.length>0,e=!L&&this.inventory.state.status!=="error";return p`<div class="app">
      <header class="toolbar">
        <div class="bar">
          ${L?B(I5,"Back",()=>this.go("")):F3(this.hass,this.narrow)}
          <h1>${C==="history"?"History":C==="products"?"Products":"Kitchen"}</h1>
          ${e&&!this.narrow?p`<div class="bar-actions">
                ${r?p`<button type="button" class="btn outlined" @click=${()=>this.scan("use")}>
                      Scan to use
                    </button>`:l}
                <button type="button" class="btn filled" @click=${()=>this.scan("add")}>
                  ${S(P1)} Scan to add
                </button>
              </div>`:l}
          ${e?B(T1,"Add without barcode",()=>this.addManually()):l}
          ${L?l:B(o3,"Products",()=>this.go("/products"))}
          ${L?l:B(V3,"History",()=>this.go("/history"))}
        </div>
        ${L?l:this.renderTabs()}
      </header>
      <main>
        ${C==="history"?p`<kitchen-history-view .hass=${this.hass} .narrow=${this.narrow}></kitchen-history-view>`:C==="products"?this.renderProducts():this.renderInventory()}
      </main>
      ${e&&this.narrow?p`<div class="bottom-bar">
            ${r?p`<button type="button" class="btn outlined big" @click=${()=>this.scan("use")}>
                  Scan to use
                </button>`:l}
            <button type="button" class="btn filled big" @click=${()=>this.scan("add")}>
              ${S(P1)} Scan to add
            </button>
          </div>`:l}
      <kitchen-add-flow .hass=${this.hass}></kitchen-add-flow>
      <kitchen-package-sheet
        .hass=${this.hass}
        .warningDays=${2}
        @kitchen-edit-product=${M=>this.productSheet.show(M.detail.productId)}
      ></kitchen-package-sheet>
      <kitchen-product-sheet .hass=${this.hass}></kitchen-product-sheet>
    </div>`}renderTabs(){let{packages:C,status:L}=this.inventory.state,r={all:C.length,fridge:0,freezer:0,pantry:0};for(let M of C)r[M.location]++;let e=["all",...r1];return p`<nav class="tabs" role="tablist" aria-label="Location">
      ${e.map(M=>p`<button
            type="button"
            role="tab"
            class="tab"
            aria-selected=${this.tab===M?"true":"false"}
            @click=${()=>this.setTab(M)}
          >
            ${M==="all"?"All":o1[M]}
            <span class="tab-count" ?hidden-count=${L!=="ready"}
              >${L==="ready"?r[M]:"00"}</span
            >
          </button>`)}
    </nav>`}renderInventory(){let{status:C,error:L,packages:r,products:e}=this.inventory.state;if(C==="error"){let o=L==="not_loaded"||L==="unknown_command";return p`<div class="content">
        <div class="state">
          <p class="state-title">${o?"Kitchen isn't loaded":"Kitchen isn't responding"}</p>
          <p class="state-text">
            ${o?"It's reloading, or it isn't set up yet. Add it in Settings \u2192 Devices & services.":"Check the connection to Home Assistant and try again."}
          </p>
          <button type="button" class="btn neutral" @click=${()=>this.inventory.retry()}>Try again</button>
        </div>
      </div>`}if(C==="loading")return p`<div class="content" aria-busy="true">
        <div class="search-skeleton"></div>
        <div class="section">
          <div class="section-title skeleton-text"></div>
          <div class="card">
            ${[0,1,2,3,4].map(()=>p`<div class="row skeleton-row">
                <span class="thumb"></span><span class="lines"><span></span><span></span></span>
              </div>`)}
          </div>
        </div>
        <span class="visually-hidden">${$1()}</span>
      </div>`;let M=F2(r,e,2),t=s0(M,this.tab,this.query),i=x0(t);return p`<div class="content">
      ${r.length?this.renderSearch():l}
      ${i.length?i.map(o=>p`<section class="section" aria-labelledby="s-${o.id}">
              <h2 class="section-title" id="s-${o.id}">
                ${o.title} <span class="section-count">${o.groups.length}</span>
              </h2>
              <ul class="card rows">
                ${o.groups.map(n=>Q3(this.hass,n,{showLocation:this.tab==="all",onOpen:this.openGroup,onQuickUse:this.quickUse}))}
              </ul>
            </section>`):this.renderEmpty(r.length===0)}
    </div>`}renderProducts(){let{products:C,packages:L,status:r}=this.inventory.state;if(r!=="ready")return this.renderInventory();let e=new Map;for(let i of L)e.set(i.product_id,(e.get(i.product_id)??0)+1);let M=x1(this.query),t=[...C.values()].filter(i=>!M||x1(i.name).includes(M)||i.barcode?.includes(M)).sort((i,o)=>i.name.localeCompare(o.name,this.hass?.locale?.language));return p`<div class="content">
      ${C.size?this.renderSearch("Search products"):l}
      ${t.length?p`<ul class="card rows">
            ${t.map(i=>{let o=e.get(i.id)??0;return p`<li class="row">
                <button type="button" class="row-main" @click=${()=>this.productSheet.show(i.id)}>
                  ${E1(i)}
                  <span class="text">
                    <span class="name"><span class="name-text">${i.name}</span></span>
                    <span class="sub">${o?`${o} in stock`:"None in stock"}</span>
                  </span>
                </button>
              </li>`})}
          </ul>`:p`<div class="state">
            <p class="state-title">${C.size?"No products match":"No products yet"}</p>
            <p class="state-text">
              ${C.size?"Try another name or barcode.":"Products you add show up here."}
            </p>
          </div>`}
    </div>`}renderSearch(C="Search food"){return p`<form class="search" role="search" @submit=${L=>L.preventDefault()}>
      <span class="search-icon">${S(M3)}</span>
      <input
        class="input"
        type="search"
        aria-label=${C}
        placeholder=${C}
        autocomplete="off"
        spellcheck="false"
        enterkeyhint="search"
        .value=${this.query}
        @input=${L=>this.query=L.target.value}
      />
      ${this.query?B(h2,"Clear search",L=>{this.query="",L.currentTarget.parentElement.querySelector("input").focus()},"clear"):l}
    </form>`}renderEmpty(C){if(this.query)return p`<div class="state">
        <p class="state-title">Nothing matches “${this.query}”</p>
        <button type="button" class="btn neutral" @click=${()=>this.query=""}>Clear search</button>
      </div>`;let L=this.tab==="all"?"the kitchen":`the ${this.tab}`;return p`<div class="state">
      ${S(f2)}
      <p class="state-title">${C?"Nothing in the kitchen yet":`Nothing in ${L}`}</p>
      <p class="state-text">Scan the barcode on a package to add it.</p>
      ${this.narrow?l:p`<button type="button" class="btn filled" @click=${()=>this.scan("add")}>
            ${S(P1)} Scan to add
          </button>`}
    </div>`}};p1.styles=[N,$,q3,w`
      :host {
        display: block;
        color: var(--kc-text);
        background: var(--kc-background);
      }
      .app {
        display: flex;
        flex-direction: column;
        height: calc(
          100dvh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px)
        );
      }
      :host([own-safe-area]) .app {
        height: 100dvh;
      }
      :host([own-safe-area]) .toolbar {
        padding-top: var(--kc-safe-top);
      }
      :host([own-safe-area]) .bottom-bar {
        padding-bottom: calc(var(--kc-space-2) + var(--kc-safe-bottom));
      }
      .toolbar {
        flex: none;
        background: var(--app-header-background-color, var(--kc-surface));
        color: var(--app-header-text-color, var(--kc-text));
        border-bottom: var(--app-header-border-bottom, 1px solid var(--kc-divider));
      }
      .bar {
        display: flex;
        align-items: center;
        gap: var(--kc-space-1);
        height: var(--header-height, 56px);
        padding: 0 var(--kc-space-1);
      }
      h1 {
        flex: 1;
        min-width: 0;
        margin: 0 0 0 var(--kc-space-3);
        font-size: var(--kc-font-xl);
        font-weight: var(--kc-weight-normal);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      :host([narrow]) h1 {
        margin-left: var(--kc-space-1);
      }
      .bar-actions {
        display: flex;
        gap: var(--kc-space-2);
        margin-right: var(--kc-space-2);
      }
      .tabs {
        display: flex;
        padding: 0 var(--kc-space-2);
        overflow-x: auto;
        scrollbar-width: none;
      }
      .tab {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 48px;
        padding: 0 var(--kc-space-4);
        border: none;
        background: transparent;
        color: var(--kc-text-2);
        font: inherit;
        font-size: var(--kc-font-m);
        font-weight: var(--kc-weight-medium);
        cursor: pointer;
        white-space: nowrap;
        user-select: none;
        -webkit-user-select: none;
        touch-action: manipulation;
        transition: color var(--kc-duration-fast) ease;
      }
      :host([narrow]) .tab {
        flex: 1;
        padding: 0 var(--kc-space-2);
      }
      .tab::after {
        content: "";
        position: absolute;
        left: var(--kc-space-2);
        right: var(--kc-space-2);
        bottom: 0;
        height: 3px;
        border-radius: 3px 3px 0 0;
        background: var(--kc-primary);
        transform: scaleY(0);
        transform-origin: bottom;
        transition: transform var(--kc-duration-fast) var(--kc-ease-out);
      }
      .tab[aria-selected="true"] {
        color: var(--kc-primary);
      }
      .tab[aria-selected="true"]::after {
        transform: none;
      }
      .tab:focus-visible {
        outline: 2px solid var(--kc-text);
        outline-offset: -4px;
      }
      @media (hover: hover) and (pointer: fine) {
        .tab:hover {
          color: var(--kc-text);
        }
        .tab[aria-selected="true"]:hover {
          color: var(--kc-primary);
        }
      }
      .tab-count {
        font-weight: var(--kc-weight-normal);
        font-variant-numeric: tabular-nums;
        opacity: 0.8;
      }
      /* Holds the width while loading, so the tabs don't shift. */
      .tab-count[hidden-count] {
        visibility: hidden;
      }

      main {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-gutter: stable;
      }
      .content {
        max-width: 880px;
        margin: 0 auto;
        padding: var(--kc-space-4) var(--kc-space-3) var(--kc-space-8);
      }
      :host(:not([narrow])) .content {
        padding: var(--kc-space-6) var(--kc-space-6) var(--kc-space-8);
      }

      .search {
        position: relative;
        margin-bottom: var(--kc-space-2);
      }
      .search .input {
        padding-left: 44px;
        padding-right: 44px;
        border-radius: var(--kc-radius-pill);
        background: var(--kc-surface);
      }
      .search .input::-webkit-search-cancel-button {
        display: none;
      }
      .search-icon {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--kc-text-2);
        pointer-events: none;
        display: flex;
      }
      .search .clear {
        position: absolute;
        right: 0;
        top: 0;
      }

      .section {
        margin-top: var(--kc-space-4);
      }
      .section-title {
        display: flex;
        align-items: baseline;
        gap: var(--kc-space-2);
        margin: 0 0 var(--kc-space-2) var(--kc-space-2);
        font-size: var(--kc-font-m);
        font-weight: var(--kc-weight-medium);
        color: var(--kc-text);
      }
      .section-count {
        color: var(--kc-text-2);
        font-weight: var(--kc-weight-normal);
        font-variant-numeric: tabular-nums;
      }
      .card {
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border: var(--ha-card-border-width, 1px) solid
          var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        border-radius: var(--ha-card-border-radius, var(--kc-radius-l));
        box-shadow: var(--ha-card-box-shadow, none);
        overflow: hidden;
      }
      .card .row + .row {
        border-top: 1px solid var(--kc-divider);
      }

      .state {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--kc-space-2);
        padding: var(--kc-space-8) var(--kc-space-4);
        text-align: center;
        color: var(--kc-text-2);
        --mdc-icon-size: 48px;
      }
      .state-title {
        margin: var(--kc-space-2) 0 0;
        font-size: var(--kc-font-l);
        font-weight: var(--kc-weight-medium);
        color: var(--kc-text);
      }
      .state-text {
        margin: 0 0 var(--kc-space-2);
        font-size: var(--kc-font-m);
      }

      .search-skeleton {
        height: 48px;
        border-radius: var(--kc-radius-pill);
        background: var(--kc-fill);
        margin-bottom: var(--kc-space-2);
      }
      .skeleton-text {
        width: 80px;
        height: 14px;
        margin-top: var(--kc-space-4);
        border-radius: var(--kc-radius-s);
        background: var(--kc-fill);
      }
      .skeleton-row {
        gap: var(--kc-space-3);
        padding: var(--kc-space-2) var(--kc-space-4);
      }
      .skeleton-row .lines {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .skeleton-row .lines span {
        height: 12px;
        width: 50%;
        border-radius: var(--kc-radius-s);
        background: var(--kc-fill);
      }
      .skeleton-row .lines span:first-child {
        width: 70%;
        height: 14px;
      }
      .skeleton-row,
      .search-skeleton,
      .skeleton-text {
        animation: kc-pulse 1.2s ease-in-out infinite;
      }
      @keyframes kc-pulse {
        50% {
          opacity: 0.55;
        }
      }

      .bottom-bar {
        flex: none;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        gap: var(--kc-space-2);
        padding: var(--kc-space-2) var(--kc-space-3);
        background: var(--app-header-background-color, var(--kc-surface));
        border-top: 1px solid var(--kc-divider);
      }
      .bottom-bar .btn {
        padding: 0 var(--kc-space-3);
      }
      @media (prefers-reduced-motion: reduce) {
        .skeleton-row,
        .search-skeleton,
        .skeleton-text {
          animation: none;
        }
      }
    `],s([y({attribute:!1})],p1.prototype,"hass",2),s([y({type:Boolean,reflect:!0})],p1.prototype,"narrow",2),s([y({attribute:!1})],p1.prototype,"route",2),s([y({attribute:!1})],p1.prototype,"panel",2),s([c()],p1.prototype,"tab",2),s([c()],p1.prototype,"query",2);D("kitchen-panel",p1);
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
