var H3=Object.defineProperty;var c7=Object.getOwnPropertyDescriptor;var h=(L,H,C)=>()=>{if(C)throw C[0];try{return L&&(H=L(L=0)),H}catch(V){throw C=[V],V}};var u7=(L,H)=>{for(var C in H)H3(L,C,{get:H[C],enumerable:!0})};var v=(L,H,C,V)=>{for(var r=V>1?void 0:V?c7(H,C):H,e=L.length-1,M;e>=0;e--)(M=L[e])&&(r=(V?M(H,C,r):M(r))||r);return V&&r&&H3(H,C,r),r};var y2,b2,a5,V3,a2,q1,y,L3,A5,n5=h(()=>{y2=globalThis,b2=y2.ShadowRoot&&(y2.ShadyCSS===void 0||y2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,a5=Symbol(),V3=new WeakMap,a2=class{constructor(H,C,V){if(this._$cssResult$=!0,V!==a5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(b2&&H===void 0){let V=C!==void 0&&C.length===1;V&&(H=V3.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),V&&V3.set(C,H))}return H}toString(){return this.cssText}},q1=L=>new a2(typeof L=="string"?L:L+"",void 0,a5),y=(L,...H)=>{let C=L.length===1?L[0]:H.reduce((V,r,e)=>V+(M=>{if(M._$cssResult$===!0)return M.cssText;if(typeof M=="number")return M;throw Error("Value passed to 'css' function must be a 'css' function result: "+M+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+L[e+1],L[0]);return new a2(C,L,a5)},L3=(L,H)=>{if(b2)L.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let V=document.createElement("style"),r=y2.litNonce;r!==void 0&&V.setAttribute("nonce",r),V.textContent=C.cssText,L.appendChild(V)}},A5=b2?L=>L:L=>L instanceof CSSStyleSheet?(H=>{let C="";for(let V of H.cssRules)C+=V.cssText;return q1(C)})(L):L});var Z7,S7,h7,f7,g7,O7,w2,r3,k7,y7,A2,n2,P2,e3,h1,d2=h(()=>{n5();n5();({is:Z7,defineProperty:S7,getOwnPropertyDescriptor:h7,getOwnPropertyNames:f7,getOwnPropertySymbols:g7,getPrototypeOf:O7}=Object),w2=globalThis,r3=w2.trustedTypes,k7=r3?r3.emptyScript:"",y7=w2.reactiveElementPolyfillSupport,A2=(L,H)=>L,n2={toAttribute(L,H){switch(H){case Boolean:L=L?k7:null;break;case Object:case Array:L=L==null?L:JSON.stringify(L)}return L},fromAttribute(L,H){let C=L;switch(H){case Boolean:C=L!==null;break;case Number:C=L===null?null:Number(L);break;case Object:case Array:try{C=JSON.parse(L)}catch{C=null}}return C}},P2=(L,H)=>!Z7(L,H),e3={attribute:!0,type:String,converter:n2,reflect:!1,useDefault:!1,hasChanged:P2};Symbol.metadata??=Symbol("metadata"),w2.litPropertyMetadata??=new WeakMap;h1=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=e3){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let V=Symbol(),r=this.getPropertyDescriptor(H,V,C);r!==void 0&&S7(this.prototype,H,r)}}static getPropertyDescriptor(H,C,V){let{get:r,set:e}=h7(this.prototype,H)??{get(){return this[C]},set(M){this[C]=M}};return{get:r,set(M){let t=r?.call(this);e?.call(this,M),this.requestUpdate(H,t,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??e3}static _$Ei(){if(this.hasOwnProperty(A2("elementProperties")))return;let H=O7(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(A2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(A2("properties"))){let C=this.properties,V=[...f7(C),...g7(C)];for(let r of V)this.createProperty(r,C[r])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[V,r]of C)this.elementProperties.set(V,r)}this._$Eh=new Map;for(let[C,V]of this.elementProperties){let r=this._$Eu(C,V);r!==void 0&&this._$Eh.set(r,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let V=new Set(H.flat(1/0).reverse());for(let r of V)C.unshift(A5(r))}else H!==void 0&&C.push(A5(H));return C}static _$Eu(H,C){let V=C.attribute;return V===!1?void 0:typeof V=="string"?V:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let V of C.keys())this.hasOwnProperty(V)&&(H.set(V,this[V]),delete this[V]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return L3(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,V){this._$AK(H,V)}_$ET(H,C){let V=this.constructor.elementProperties.get(H),r=this.constructor._$Eu(H,V);if(r!==void 0&&V.reflect===!0){let e=(V.converter?.toAttribute!==void 0?V.converter:n2).toAttribute(C,V.type);this._$Em=H,e==null?this.removeAttribute(r):this.setAttribute(r,e),this._$Em=null}}_$AK(H,C){let V=this.constructor,r=V._$Eh.get(H);if(r!==void 0&&this._$Em!==r){let e=V.getPropertyOptions(r),M=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:n2;this._$Em=r;let t=M.fromAttribute(C,e.type);this[r]=t??this._$Ej?.get(r)??t,this._$Em=null}}requestUpdate(H,C,V,r=!1,e){if(H!==void 0){let M=this.constructor;if(r===!1&&(e=this[H]),V??=M.getPropertyOptions(H),!((V.hasChanged??P2)(e,C)||V.useDefault&&V.reflect&&e===this._$Ej?.get(H)&&!this.hasAttribute(M._$Eu(H,V))))return;this.C(H,C,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:V,reflect:r,wrapped:e},M){V&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,M??C??this[H]),e!==!0||M!==void 0)||(this._$AL.has(H)||(this.hasUpdated||V||(C=void 0),this._$AL.set(H,C)),r===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,e]of this._$Ep)this[r]=e;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[r,e]of V){let{wrapped:M}=e,t=this[r];M!==!0||this._$AL.has(r)||t===void 0||this.C(r,void 0,e,t)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(C)):this._$EM()}catch(V){throw H=!1,this._$EM(),V}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};h1.elementStyles=[],h1.shadowRootOptions={mode:"open"},h1[A2("elementProperties")]=new Map,h1[A2("finalized")]=new Map,y7?.({ReactiveElement:h1}),(w2.reactiveElementVersions??=[]).push("2.1.2")});function m3(L,H){if(!s5(L)||!L.hasOwnProperty("raw"))throw Error("invalid template strings array");return t3!==void 0?t3.createHTML(H):H}function F1(L,H,C=L,V){if(H===g1)return H;let r=V!==void 0?C._$Co?.[V]:C._$Cl,e=l2(H)?void 0:H._$litDirective$;return r?.constructor!==e&&(r?._$AO?.(!1),e===void 0?r=void 0:(r=new e(L),r._$AT(L,C,V)),V!==void 0?(C._$Co??=[])[V]=r:C._$Cl=r),r!==void 0&&(H=F1(L,r._$AS(L,H.values),r,V)),H}var p5,M3,T2,t3,m5,f1,l5,b7,R1,m2,l2,s5,d3,d5,p2,i3,o3,B1,a3,A3,p3,v5,p,w4,P4,g1,l,n3,E1,l3,s2,B2,j1,_1,E2,R2,F2,_2,s3,w7,v3,D1=h(()=>{p5=globalThis,M3=L=>L,T2=p5.trustedTypes,t3=T2?T2.createPolicy("lit-html",{createHTML:L=>L}):void 0,m5="$lit$",f1=`lit$${Math.random().toFixed(9).slice(2)}$`,l5="?"+f1,b7=`<${l5}>`,R1=document,m2=()=>R1.createComment(""),l2=L=>L===null||typeof L!="object"&&typeof L!="function",s5=Array.isArray,d3=L=>s5(L)||typeof L?.[Symbol.iterator]=="function",d5=`[ 	
\f\r]`,p2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,i3=/-->/g,o3=/>/g,B1=RegExp(`>|${d5}(?:([^\\s"'>=/]+)(${d5}*=${d5}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),a3=/'/g,A3=/"/g,p3=/^(?:script|style|textarea|title)$/i,v5=L=>(H,...C)=>({_$litType$:L,strings:H,values:C}),p=v5(1),w4=v5(2),P4=v5(3),g1=Symbol.for("lit-noChange"),l=Symbol.for("lit-nothing"),n3=new WeakMap,E1=R1.createTreeWalker(R1,129);l3=(L,H)=>{let C=L.length-1,V=[],r,e=H===2?"<svg>":H===3?"<math>":"",M=p2;for(let t=0;t<C;t++){let i=L[t],o,n,a=-1,A=0;for(;A<i.length&&(M.lastIndex=A,n=M.exec(i),n!==null);)A=M.lastIndex,M===p2?n[1]==="!--"?M=i3:n[1]!==void 0?M=o3:n[2]!==void 0?(p3.test(n[2])&&(r=RegExp("</"+n[2],"g")),M=B1):n[3]!==void 0&&(M=B1):M===B1?n[0]===">"?(M=r??p2,a=-1):n[1]===void 0?a=-2:(a=M.lastIndex-n[2].length,o=n[1],M=n[3]===void 0?B1:n[3]==='"'?A3:a3):M===A3||M===a3?M=B1:M===i3||M===o3?M=p2:(M=B1,r=void 0);let d=M===B1&&L[t+1].startsWith("/>")?" ":"";e+=M===p2?i+b7:a>=0?(V.push(o),i.slice(0,a)+m5+i.slice(a)+f1+d):i+f1+(a===-2?t:d)}return[m3(L,e+(L[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),V]},s2=class L{constructor({strings:H,_$litType$:C},V){let r;this.parts=[];let e=0,M=0,t=H.length-1,i=this.parts,[o,n]=l3(H,C);if(this.el=L.createElement(o,V),E1.currentNode=this.el.content,C===2||C===3){let a=this.el.content.firstChild;a.replaceWith(...a.childNodes)}for(;(r=E1.nextNode())!==null&&i.length<t;){if(r.nodeType===1){if(r.hasAttributes())for(let a of r.getAttributeNames())if(a.endsWith(m5)){let A=n[M++],d=r.getAttribute(a).split(f1),m=/([.?@])?(.*)/.exec(A);i.push({type:1,index:e,name:m[2],strings:d,ctor:m[1]==="."?E2:m[1]==="?"?R2:m[1]==="@"?F2:_1}),r.removeAttribute(a)}else a.startsWith(f1)&&(i.push({type:6,index:e}),r.removeAttribute(a));if(p3.test(r.tagName)){let a=r.textContent.split(f1),A=a.length-1;if(A>0){r.textContent=T2?T2.emptyScript:"";for(let d=0;d<A;d++)r.append(a[d],m2()),E1.nextNode(),i.push({type:2,index:++e});r.append(a[A],m2())}}}else if(r.nodeType===8)if(r.data===l5)i.push({type:2,index:e});else{let a=-1;for(;(a=r.data.indexOf(f1,a+1))!==-1;)i.push({type:7,index:e}),a+=f1.length-1}e++}}static createElement(H,C){let V=R1.createElement("template");return V.innerHTML=H,V}};B2=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:V}=this._$AD,r=(H?.creationScope??R1).importNode(C,!0);E1.currentNode=r;let e=E1.nextNode(),M=0,t=0,i=V[0];for(;i!==void 0;){if(M===i.index){let o;i.type===2?o=new j1(e,e.nextSibling,this,H):i.type===1?o=new i.ctor(e,i.name,i.strings,this,H):i.type===6&&(o=new _2(e,this,H)),this._$AV.push(o),i=V[++t]}M!==i?.index&&(e=E1.nextNode(),M++)}return E1.currentNode=R1,r}p(H){let C=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(H,V,C),C+=V.strings.length-2):V._$AI(H[C])),C++}},j1=class L{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,V,r){this.type=2,this._$AH=l,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=V,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=F1(this,H,C),l2(H)?H===l||H==null||H===""?(this._$AH!==l&&this._$AR(),this._$AH=l):H!==this._$AH&&H!==g1&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):d3(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==l&&l2(this._$AH)?this._$AA.nextSibling.data=H:this.T(R1.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:V}=H,r=typeof V=="number"?this._$AC(H):(V.el===void 0&&(V.el=s2.createElement(m3(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===r)this._$AH.p(C);else{let e=new B2(r,this),M=e.u(this.options);e.p(C),this.T(M),this._$AH=e}}_$AC(H){let C=n3.get(H.strings);return C===void 0&&n3.set(H.strings,C=new s2(H)),C}k(H){s5(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,V,r=0;for(let e of H)r===C.length?C.push(V=new L(this.O(m2()),this.O(m2()),this,this.options)):V=C[r],V._$AI(e),r++;r<C.length&&(this._$AR(V&&V._$AB.nextSibling,r),C.length=r)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let V=M3(H).nextSibling;M3(H).remove(),H=V}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},_1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,V,r,e){this.type=1,this._$AH=l,this._$AN=void 0,this.element=H,this.name=C,this._$AM=r,this.options=e,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=l}_$AI(H,C=this,V,r){let e=this.strings,M=!1;if(e===void 0)H=F1(this,H,C,0),M=!l2(H)||H!==this._$AH&&H!==g1,M&&(this._$AH=H);else{let t=H,i,o;for(H=e[0],i=0;i<e.length-1;i++)o=F1(this,t[V+i],C,i),o===g1&&(o=this._$AH[i]),M||=!l2(o)||o!==this._$AH[i],o===l?H=l:H!==l&&(H+=(o??"")+e[i+1]),this._$AH[i]=o}M&&!r&&this.j(H)}j(H){H===l?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},E2=class extends _1{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===l?void 0:H}},R2=class extends _1{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==l)}},F2=class extends _1{constructor(H,C,V,r,e){super(H,C,V,r,e),this.type=5}_$AI(H,C=this){if((H=F1(this,H,C,0)??l)===g1)return;let V=this._$AH,r=H===l&&V!==l||H.capture!==V.capture||H.once!==V.once||H.passive!==V.passive,e=H!==l&&(V===l||r);r&&this.element.removeEventListener(this.name,this,V),e&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},_2=class{constructor(H,C,V){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(H){F1(this,H)}},s3={M:m5,P:f1,A:l5,C:1,L:l3,R:B2,D:d3,V:F1,I:j1,H:_1,N:R2,U:F2,B:E2,F:_2},w7=p5.litHtmlPolyfillSupport;w7?.(s2,j1),(p5.litHtmlVersions??=[]).push("3.3.3");v3=(L,H,C)=>{let V=C?.renderBefore??H,r=V._$litPart$;if(r===void 0){let e=C?.renderBefore??null;V._$litPart$=r=new j1(H.insertBefore(m2(),e),e,void 0,C??{})}return r._$AI(L),r}});var x5,b,P7,x3=h(()=>{d2();d2();D1();D1();x5=globalThis,b=class extends h1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=v3(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return g1}};b._$litElement$=!0,b.finalized=!0,x5.litElementHydrateSupport?.({LitElement:b});P7=x5.litElementPolyfillSupport;P7?.({LitElement:b});(x5.litElementVersions??=[]).push("4.2.2")});var c3=h(()=>{});var z=h(()=>{d2();D1();x3();c3()});var u3=h(()=>{});function P(L){return(H,C)=>typeof C=="object"?B7(L,H,C):((V,r,e)=>{let M=r.hasOwnProperty(e);return r.constructor.createProperty(e,V),M?Object.getOwnPropertyDescriptor(r,e):void 0})(L,H,C)}var T7,B7,c5=h(()=>{d2();T7={attribute:!0,type:String,converter:n2,reflect:!1,hasChanged:P2},B7=(L=T7,H,C)=>{let{kind:V,metadata:r}=C,e=globalThis.litPropertyMetadata.get(r);if(e===void 0&&globalThis.litPropertyMetadata.set(r,e=new Map),V==="setter"&&((L=Object.create(L)).wrapped=!0),e.set(C.name,L),V==="accessor"){let{name:M}=C;return{set(t){let i=H.get.call(this);H.set.call(this,t),this.requestUpdate(M,i,L,!0,t)},init(t){return t!==void 0&&this.C(M,void 0,L,t),t}}}if(V==="setter"){let{name:M}=C;return function(t){let i=this[M];H.call(this,t),this.requestUpdate(M,i,L,!0,t)}}throw Error("Unsupported decorator location: "+V)}});function c(L){return P({...L,state:!0,attribute:!1})}var Z3=h(()=>{c5();});var S3=h(()=>{});var I1,K1=h(()=>{I1=(L,H,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof H!="object"&&Object.defineProperty(L,H,C),C)});function K(L,H){return(C,V,r)=>{let e=M=>M.renderRoot?.querySelector(L)??null;if(H){let{get:M,set:t}=typeof V=="object"?C:r??(()=>{let i=Symbol();return{get(){return this[i]},set(o){this[i]=o}}})();return I1(C,V,{get(){let i=M.call(this);return i===void 0&&(i=e(this),(i!==null||this.hasUpdated)&&t.call(this,i)),i}})}return I1(C,V,{get(){return e(this)}})}}var h3=h(()=>{K1();});var f3=h(()=>{K1();});var g3=h(()=>{K1();});var O3=h(()=>{K1();});var k3=h(()=>{K1();});var p1=h(()=>{u3();c5();Z3();S3();h3();f3();g3();O3();k3()});var y3,D2,Y1,u5=h(()=>{y3={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},D2=L=>(...H)=>({_$litDirective$:L,values:H}),Y1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,V){this._$Ct=H,this._$AM=C,this._$Ci=V}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}}});var E7,b3,w3,X1,b1,R7,I2,P3,N2,Z5=h(()=>{D1();({I:E7}=s3),b3=L=>L,w3=()=>document.createComment(""),X1=(L,H,C)=>{let V=L._$AA.parentNode,r=H===void 0?L._$AB:H._$AA;if(C===void 0){let e=V.insertBefore(w3(),r),M=V.insertBefore(w3(),r);C=new E7(e,M,L,L.options)}else{let e=C._$AB.nextSibling,M=C._$AM,t=M!==L;if(t){let i;C._$AQ?.(L),C._$AM=L,C._$AP!==void 0&&(i=L._$AU)!==M._$AU&&C._$AP(i)}if(e!==r||t){let i=C._$AA;for(;i!==e;){let o=b3(i).nextSibling;b3(V).insertBefore(i,r),i=o}}}return C},b1=(L,H,C=L)=>(L._$AI(H,C),L),R7={},I2=(L,H=R7)=>L._$AH=H,P3=L=>L._$AH,N2=L=>{L._$AR(),L._$AA.remove()}});var T3,v2,B3=h(()=>{D1();u5();Z5();T3=(L,H,C)=>{let V=new Map;for(let r=H;r<=C;r++)V.set(L[r],r);return V},v2=D2(class extends Y1{constructor(L){if(super(L),L.type!==y3.CHILD)throw Error("repeat() can only be used in text expressions")}dt(L,H,C){let V;C===void 0?C=H:H!==void 0&&(V=H);let r=[],e=[],M=0;for(let t of L)r[M]=V?V(t,M):M,e[M]=C(t,M),M++;return{values:e,keys:r}}render(L,H,C){return this.dt(L,H,C).values}update(L,[H,C,V]){let r=P3(L),{values:e,keys:M}=this.dt(H,C,V);if(!Array.isArray(r))return this.ut=M,e;let t=this.ut??=[],i=[],o,n,a=0,A=r.length-1,d=0,m=e.length-1;for(;a<=A&&d<=m;)if(r[a]===null)a++;else if(r[A]===null)A--;else if(t[a]===M[d])i[d]=b1(r[a],e[d]),a++,d++;else if(t[A]===M[m])i[m]=b1(r[A],e[m]),A--,m--;else if(t[a]===M[m])i[m]=b1(r[a],e[m]),X1(L,i[m+1],r[a]),a++,m--;else if(t[A]===M[d])i[d]=b1(r[A],e[d]),X1(L,r[a],r[A]),A--,d++;else if(o===void 0&&(o=T3(M,d,m),n=T3(t,a,A)),o.has(t[a]))if(o.has(t[A])){let s=n.get(M[d]),x=s!==void 0?r[s]:null;if(x===null){let O=X1(L,r[a]);b1(O,e[d]),i[d]=O}else i[d]=b1(x,e[d]),X1(L,r[a],x),r[s]=null;d++}else N2(r[A]),A--;else N2(r[a]),a++;for(;d<=m;){let s=X1(L,i[m+1]);b1(s,e[d]),i[d++]=s}for(;a<=A;){let s=r[a++];s!==null&&N2(s)}return this.ut=M,I2(L,i),g1}})});var S5=h(()=>{B3()});var N1,E3,$1,R3,F3,_3,$2,U2,D3,I3,W2,N3,z2,$3,U3,W3,x2,z3,G3,G2,Q2,Q3,q3,q2,j3,K3,Y3,X3,J3,C0,H0,V0,J1,L0,h5,r0,e0,M0,t0,U1,i0,o0,X=h(()=>{N1="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z",E3="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",$1="M4,6H6V18H4V6M7,6H8V18H7V6M9,6H12V18H9V6M13,6H14V18H13V6M16,6H18V18H16V6M19,6H20V18H19V6M2,4V8H0V4A2,2 0 0,1 2,2H6V4H2M22,2A2,2 0 0,1 24,4V8H22V4H18V2H22M2,16V20H6V22H2A2,2 0 0,1 0,20V16H2M22,20V16H24V20A2,2 0 0,1 22,22H18V20H22Z",R3="M11.96,1.21C11.3,2.76 10.64,4.31 10.65,5.82C10.66,6.42 10.77,7 10.94,7.62C10.86,7.46 10.77,7.31 10.67,7.17C9.83,6 8.17,5 6.5,4C6.5,4.8 6.5,5.59 6.68,6.36L13,12.68V10.7C14.5,9.8 15.92,8.88 16.67,7.83C17.5,6.67 17.5,5.33 17.5,4C15.83,5 14.17,6 13.33,7.17C13.23,7.31 13.15,7.45 13.07,7.59C13.25,6.96 13.36,6.32 13.35,5.69C13.34,4.18 12.65,2.69 11.96,1.21M3.28,5.5L2,6.77L6.64,11.41C6.75,12 6.95,12.55 7.33,13.08C8.08,14.13 9.5,15.05 11,15.95V18.23L10.67,17.67C9.83,16.5 8.17,15.5 6.5,14.5C6.5,15.83 6.5,17.17 7.33,18.33C8.08,19.38 9.5,20.3 11,21.2V23H13V21.2C13.74,20.76 14.45,20.31 15.07,19.84L18.73,23.5L20,22.22C14,16.23 9.1,11.32 3.28,5.5M17.5,9.25C15.83,10.25 14.17,11.25 13.33,12.42L13.12,12.79L15,14.66C15.67,14.16 16.27,13.64 16.67,13.08C17.5,11.92 17.5,10.58 17.5,9.25M17.5,14.5C16.93,14.84 16.38,15.18 15.85,15.53L17.29,16.97C17.5,16.17 17.5,15.33 17.5,14.5Z",F3="M10 2V4H10.91C10.65 5.79 9 7.5 8 9V13.77C9.32 14.96 9.32 17.04 8 18.23V20C8 21.11 8.9 22 10 22H14C15.11 22 16 21.11 16 20V18.23C14.68 17.04 14.68 14.96 16 13.77V9C15 7.5 13.35 5.79 13.09 4H14V2M12 6.5C12.24 7 13.54 8.5 13.9 8.91L14 9V13C13.35 13.87 13 14.92 13 16C13 17.08 13.35 18.13 14 19V20H10V19C10.65 18.13 11 17.08 11 16C11 14.92 10.65 13.87 10 13V9L10.1 8.91C10.46 8.5 11.76 7 12 6.5Z",_3="M12,2C17.5,2 22,5.36 22,9.5C22,11.19 21.26,12.75 20,14V22H4V14C2.74,12.75 2,11.19 2,9.5C2,5.36 6.5,2 12,2M18,13.14C19.24,12.17 20,10.89 20,9.5C20,6.46 16.42,4 12,4C7.58,4 4,6.46 4,9.5C4,10.89 4.76,12.17 6,13.14V20H18V13.14M8,18V14H12V18H8Z",$2="M1.2,4.47L2.5,3.2L20,20.72L18.73,22L16.73,20H4A2,2 0 0,1 2,18V6C2,5.78 2.04,5.57 2.1,5.37L1.2,4.47M7,4L9,2H15L17,4H20A2,2 0 0,1 22,6V18C22,18.6 21.74,19.13 21.32,19.5L16.33,14.5C16.76,13.77 17,12.91 17,12A5,5 0 0,0 12,7C11.09,7 10.23,7.24 9.5,7.67L5.82,4H7M7,12A5,5 0 0,0 12,17C12.5,17 13.03,16.92 13.5,16.77L11.72,15C10.29,14.85 9.15,13.71 9,12.28L7.23,10.5C7.08,10.97 7,11.5 7,12M12,9A3,3 0 0,1 15,12C15,12.35 14.94,12.69 14.83,13L11,9.17C11.31,9.06 11.65,9 12,9Z",U2="M20,4H16.83L15,2H9L7.17,4H4A2,2 0 0,0 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6A2,2 0 0,0 20,4M20,18H4V6H8.05L9.88,4H14.12L15.95,6H20V18M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15Z",D3="M16,10L15.8,11H13.5A0.5,0.5 0 0,0 13,11.5A0.5,0.5 0 0,0 13.5,12H15.6L14.6,17H12.5A0.5,0.5 0 0,0 12,17.5A0.5,0.5 0 0,0 12.5,18H14.4L14,20A2,2 0 0,1 12,22A2,2 0 0,1 10,20L9,15H10.5A0.5,0.5 0 0,0 11,14.5A0.5,0.5 0 0,0 10.5,14H8.8L8,10C8,8.8 8.93,7.77 10.29,7.29L8.9,5.28C8.59,4.82 8.7,4.2 9.16,3.89C9.61,3.57 10.23,3.69 10.55,4.14L11,4.8V3A1,1 0 0,1 12,2A1,1 0 0,1 13,3V5.28L14.5,3.54C14.83,3.12 15.47,3.07 15.89,3.43C16.31,3.78 16.36,4.41 16,4.84L13.87,7.35C15.14,7.85 16,8.85 16,10Z",I3="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z",W2="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z",N3="M11 17.5C11 16.67 11.67 16 12.5 16C12.79 16 13.06 16.09 13.29 16.23L20.75 11.93C20.35 11.22 19.9 10.55 19.41 9.9C19.29 9.96 19.15 10 19 10C18.45 10 18 9.55 18 9C18 8.8 18.08 8.62 18.18 8.46C16.45 6.64 14.34 5.2 12 4.25C11.85 5.24 11 6 10 6C8.9 6 8 5.11 8 4C8 3.72 8.06 3.45 8.16 3.21C7.3 3.08 6.41 3 5.5 3C5.33 3 5.17 3 5 3.03V9.05C6.14 9.28 7 10.29 7 11.5S6.14 13.72 5 13.95V21L11 17.54C11 17.53 11 17.5 11 17.5M14 9C15.11 9 16 9.9 16 11S15.11 13 14 13 12 12.11 12 11 12.9 9 14 9M9 16C8.45 16 8 15.55 8 15S8.45 14 9 14 10 14.45 10 15 9.55 16 9 16M9 10C8.45 10 8 9.55 8 9S8.45 8 9 8 10 8.45 10 9 9.55 10 9 10Z",z2="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",$3="M20.87 10.5C20.6 10 20 10 20 10H18V9C18 8 17 8 17 8H15V7C15 6 14 6 14 6H13V4C13 3 12 3 12 3C7.03 3 3 7.03 3 12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12C21 11.5 20.96 11 20.87 10.5M11.32 18.96C12 18.82 12.5 18.22 12.5 17.5C12.5 16.67 11.83 16 11 16S9.5 16.67 9.5 17.5C9.5 18 9.76 18.47 10.16 18.74C7.54 18.04 5.5 15.81 5.09 13.12C5 12.61 5 12.11 5 11.62C5.07 12.39 5.71 13 6.5 13C7.33 13 8 12.33 8 11.5S7.33 10 6.5 10C5.82 10 5.25 10.46 5.07 11.08C5.47 8 7.91 5.5 11 5.07V6.5C11 7.33 11.67 8 12.5 8H13V8.5C13 9.33 13.67 10 14.5 10H16V10.5C16 11.33 16.67 12 17.5 12H19C19 16.08 15.5 19.36 11.32 18.96M9.5 9C8.67 9 8 8.33 8 7.5S8.67 6 9.5 6 11 6.67 11 7.5 10.33 9 9.5 9M13 12.5C13 13.33 12.33 14 11.5 14S10 13.33 10 12.5 10.67 11 11.5 11 13 11.67 13 12.5M18 14.5C18 15.33 17.33 16 16.5 16S15 15.33 15 14.5 15.67 13 16.5 13 18 13.67 18 14.5Z",U3="M18.32,8H5.67L5.23,4H18.77M12,19A3,3 0 0,1 9,16C9,14 12,10.6 12,10.6C12,10.6 15,14 15,16A3,3 0 0,1 12,19M3,2L5,20.23C5.13,21.23 5.97,22 7,22H17C18,22 18.87,21.23 19,20.23L21,2H3Z",W3="M7 2C5.9 2 5 2.9 5 4V19C5 20.11 5.9 21 7 21V22H9V21H15V22H17V21C18.11 21 19 20.11 19 19V4C19 2.9 18.11 2 17 2H7M7 4H17V7H7V4M7 9H17V12H7V9M7 14H11V19H7V14M13 14H17V19H13V14M8 15V18H10V15H8M14 15V18H16V15H14Z",x2="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z",z3="M12 4C14.32 4 17.5 10.7 17.5 14.5C17.5 17.53 15.03 20 12 20S6.5 17.53 6.5 14.5C6.5 10.7 9.68 4 12 4M12 2C7.86 2 4.5 10.36 4.5 14.5C4.5 18.64 7.86 22 12 22S19.5 18.64 19.5 14.5C19.5 10.36 16.14 2 12 2Z",G3="M12,20L12.76,17C9.5,16.79 6.59,15.4 5.75,13.58C5.66,14.06 5.53,14.5 5.33,14.83C4.67,16 3.33,16 2,16C3.1,16 3.5,14.43 3.5,12.5C3.5,10.57 3.1,9 2,9C3.33,9 4.67,9 5.33,10.17C5.53,10.5 5.66,10.94 5.75,11.42C6.4,10 8.32,8.85 10.66,8.32L9,5C11,5 13,5 14.33,5.67C15.46,6.23 16.11,7.27 16.69,8.38C19.61,9.08 22,10.66 22,12.5C22,14.38 19.5,16 16.5,16.66C15.67,17.76 14.86,18.78 14.17,19.33C13.33,20 12.67,20 12,20M17,11A1,1 0 0,0 16,12A1,1 0 0,0 17,13A1,1 0 0,0 18,12A1,1 0 0,0 17,11Z",G2="M9,10L6,5H18L15,10H9M18,4H6V2H18V4M9,22V11H15V22H9M12,13A1,1 0 0,0 11,14A1,1 0 0,0 12,15A1,1 0 0,0 13,14A1,1 0 0,0 12,13Z",Q2="M2,5.27L3.28,4L20,20.72L18.73,22L15,18.27V22H9V12.27L2,5.27M18,5L15,10H11.82L6.82,5H18M18,4H6V2H18V4M15,11V13.18L12.82,11H15Z",Q3="M15.71 4C16.54 4 17.33 4.22 18 4.66C19.14 5.4 19.84 6.53 20 7.84C20.11 9.13 19.66 10.4 18.75 11.31C18.05 12 17.16 12.44 16.18 12.54C14.27 12.74 12.59 13.5 11.34 14.77C11.13 14.97 10.9 15 10.77 15C10.65 15 10.42 14.97 10.21 14.77L9.22 13.78C9.04 13.6 9 13.39 9 13.25C9 13 9.11 12.78 9.32 12.57C10.53 11.35 11.27 9.73 11.45 7.87C11.58 6.54 12.29 5.4 13.45 4.65C14.11 4.22 14.89 4 15.71 4M15.71 2C14.54 2 13.37 2.32 12.36 2.97C10.6 4.1 9.63 5.86 9.46 7.68C9.33 9 8.83 10.23 7.91 11.15L7.88 11.18C6.72 12.34 6.72 14.11 7.81 15.19L8.8 16.18C9.35 16.73 10.06 17 10.77 17S12.2 16.73 12.75 16.18C13.72 15.21 15 14.68 16.39 14.53C17.76 14.38 19.1 13.78 20.16 12.73C22.93 9.96 22.57 5.26 19.09 3C18.08 2.33 16.9 2 15.71 2M6.26 19.86C6.53 20.42 6.44 21.1 5.97 21.56C5.39 22.15 4.44 22.15 3.85 21.56C3.58 21.29 3.44 20.94 3.42 20.58C3.06 20.56 2.71 20.42 2.44 20.15C1.85 19.56 1.85 18.61 2.44 18.03C2.9 17.57 3.59 17.47 4.14 17.74L6.62 15.31C6.76 15.5 6.92 15.72 7.1 15.9L8.09 16.89C8.3 17.09 8.5 17.26 8.76 17.41L6.26 19.86Z",q3="M22,18A4,4 0 0,1 18,22H15A4,4 0 0,1 11,18V16H17.79L20.55,11.23L22.11,12.13L19.87,16H22V18M9,22H2C2,19 2,16 2.33,12.83C2.6,10.3 3.08,7.66 3.6,5H3V3H4L7,3H8V5H7.4C7.92,7.66 8.4,10.3 8.67,12.83C9,16 9,19 9,22Z",q2="M9,21V22H7V21A2,2 0 0,1 5,19V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V19A2,2 0 0,1 17,21V22H15V21H9M7,4V9H17V4H7M7,19H17V11H7V19M8,12H10V15H8V12M8,6H10V8H8V6Z",j3="M16 13H15.5C14.8 11.7 14.3 10 13.8 8.3L14.7 9.2C17.4 11.3 19.8 10.9 19.8 10.9S20.5 7.1 17.8 5.1C15.5 3.3 13.4 3.3 12.8 3.4C12.7 2.8 12.7 2.3 12.6 1.9L11.2 2C11.2 5.2 8.5 11.1 7.6 13C5.6 13.2 4 14.9 4 17C4 19.2 5.8 21 8 21C9.1 21 10 20.6 10.7 19.9C10.3 19 10 18 10 17S10.3 15 10.7 14.1C10.3 13.7 9.7 13.4 9.2 13.2C9.9 11.7 11.1 9 11.9 6.4C12.3 8.7 13.1 11.4 14.1 13.5C12.9 14.2 12 15.5 12 17C12 19.2 13.8 21 16 21S20 19.2 20 17 18.2 13 16 13M8 15.5C7.2 15.5 6.5 16.2 6.5 17H5.5C5.5 15.6 6.6 14.5 8 14.5V15.5M16 15.5C15.2 15.5 14.5 16.2 14.5 17H13.5C13.5 15.6 14.6 14.5 16 14.5V15.5Z",K3="M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3",Y3="M17.5 6.05C17.25 3.22 14.89 1 12 1S6.75 3.22 6.5 6.05C5.09 6.28 4 7.5 4 9C4 10.66 5.34 12 7 12L12 22L17 12C18.66 12 20 10.66 20 9C20 7.5 18.91 6.28 17.5 6.05M12 17.53L8.89 11.31C8.95 11.26 9 11.21 9.08 11.16C9.93 11.69 10.93 12 12 12S14.07 11.69 14.92 11.16C15 11.21 15.05 11.26 15.11 11.31L12 17.53Z",X3="M21,17H7V3H21M21,1H7A2,2 0 0,0 5,3V17A2,2 0 0,0 7,19H21A2,2 0 0,0 23,17V3A2,2 0 0,0 21,1M3,5H1V21A2,2 0 0,0 3,23H19V21H3M15.96,10.29L13.21,13.83L11.25,11.47L8.5,15H19.5L15.96,10.29Z",J3="M4,5A2,2 0 0,0 2,7V17A2,2 0 0,0 4,19H20A2,2 0 0,0 22,17V7A2,2 0 0,0 20,5H4M4,7H20V17H4V7M5,8V10H7V8H5M8,8V10H10V8H8M11,8V10H13V8H11M14,8V10H16V8H14M17,8V10H19V8H17M5,11V13H7V11H5M8,11V13H10V11H8M11,11V13H13V11H11M14,11V13H16V11H14M17,11V13H19V11H17M8,14V16H16V14H8Z",C0="M12,17C10.89,17 10,16.1 10,15C10,13.89 10.89,13 12,13A2,2 0 0,1 14,15A2,2 0 0,1 12,17M18,20V10H6V20H18M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V10C4,8.89 4.89,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z",H0="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z",V0="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",J1="M19,13H5V11H19V13Z",L0="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M7,13H17V11H7",h5="M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z",r0="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L10.11,5.22L16,8.61L17.96,7.5L12,4.15M6.04,7.5L12,10.85L13.96,9.75L8.08,6.35L6.04,7.5M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z",e0="M4 16.5V8H3V7H4V6H3V5H4V4H3V3H9C9.5 3.03 9.95 3.24 10.34 3.63S10.95 4.5 11 5H21V6H11C10.95 6.53 10.73 7 10.34 7.43S9.5 8.05 9 8H7V15.05C7.05 15.05 7.13 15.04 7.24 15S7.44 15 7.5 15C8.06 15 8.7 15.14 9.42 15.42C9.83 14.5 10.53 13.68 11.53 13S13.53 12 14.53 12C16.06 12 17.36 12.53 18.42 13.59S20 15.95 20 17.5C20 17.55 20 17.64 20 17.77S19.97 17.97 19.97 18H3.14C3.27 17.5 3.55 17 4 16.5M6 15.23V8H5V15.7C5.5 15.45 5.81 15.3 6 15.23M9 7V6H7V7H9M9 4H7V5H9V4M5 4V5H6V4H5M5 6V7H6V6H5M2 19H22L20 21H4L2 19Z",M0="M12 23C11.53 23 11.07 22.95 10.61 22.85C7.1 22.1 4.87 18.64 5.62 15.13C5.87 13.95 6.45 12.87 7.28 12C7.62 11.64 7.62 11.08 7.28 10.72C5.2 8.14 5.6 4.36 8.18 2.28S14.54.607 16.62 3.19C18.39 5.38 18.39 8.5 16.62 10.72C16.33 11.13 16.37 11.7 16.72 12.06C19.17 14.68 19.04 18.8 16.41 21.25C15.22 22.37 13.64 23 12 23M12 3C11.09 3 10.2 3.31 9.5 3.89C8.55 4.65 8 5.79 8 7C8 7.91 8.31 8.79 8.88 9.5C9.84 10.64 9.77 12.33 8.73 13.41C7.03 15.22 7.13 18.07 8.94 19.77S13.6 21.38 15.3 19.56C16.92 17.83 16.92 15.14 15.3 13.41C14.23 12.32 14.15 10.6 15.12 9.41C16.5 7.69 16.22 5.17 14.5 3.79C14 3.41 13.47 3.14 12.88 3C12.59 3 12.29 3 12 3M12 6C12 6.55 12.45 7 13 7S14 6.55 14 6 13.55 5 13 5 12 5.45 12 6M14 19C14.55 19 15 18.55 15 18S14.55 17 14 17 13 17.45 13 18 13.45 19 14 19M13 16C13.55 16 14 15.55 14 15S13.55 14 13 14 12 14.45 12 15 12.45 16 13 16M11 18C11.55 18 12 17.55 12 17S11.55 16 11 16 10 16.45 10 17 10.45 18 11 18Z",t0="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z",U1="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",i0="M19 5.3C20.2 5.8 21 7.1 21 8.5C21 15.4 15.4 21 8.5 21C7.1 21 5.9 20.2 5.3 19L3 20.5V14.5L5.3 16C5.9 14.8 7.1 14 8.5 14C11.5 14 14 11.5 14 8.5C14 7.1 14.8 5.9 16 5.3L14.5 3H20.5L19 5.3Z",o0="M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z"});var D,u2,u0,w1,Z0,I,S0,Z,E,V2,h0,g5,q=h(()=>{"use strict";z();X();D=(L,H)=>{customElements.get(L)||customElements.define(L,H)},u2=L=>customElements.get(L)!==void 0,u0=(L,H)=>{for(let C of H)u2(C)||customElements.whenDefined(C).then(()=>L.requestUpdate())},w1=(L,H,C)=>L.dispatchEvent(new CustomEvent(H,{detail:C,bubbles:!0,composed:!0})),Z0=(L,H=!1)=>{H?history.replaceState(history.state,"",L):history.pushState(null,"",L),w1(window,"location-changed",{replace:H})},I=L=>{w1(window,"haptic",L)},S0=L=>p`<svg class="kc-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d=${L}></path>
  </svg>`,Z=L=>u2("ha-svg-icon")?p`<ha-svg-icon .path=${L}></ha-svg-icon>`:S0(L),E=(L,H,C,V="",r=!1)=>u2("ha-icon-button")?p`<ha-icon-button
        class=${V}
        ?disabled=${r}
        .path=${L}
        .label=${H}
        @click=${C}
      ></ha-icon-button>`:p`<button
        type="button"
        class="kc-icon-button ${V}"
        aria-label=${H}
        title=${H}
        ?disabled=${r}
        @click=${C}
      >
        ${S0(L)}
      </button>`,V2=(L="Loading")=>u2("ha-spinner")?p`<ha-spinner size="small" aria-label=${L}></ha-spinner>`:p`<span class="kc-spinner" role="progressbar" aria-label=${L}></span>`,h0=(L,H)=>u2("ha-menu-button")?p`<ha-menu-button .hass=${L} .narrow=${H}></ha-menu-button>`:H?E(V0,"Sidebar",C=>w1(C.currentTarget,"hass-toggle-menu")):l,g5=L=>{let H=L?.auth?.external;return H?.config?.hasBarCodeScanner?H:void 0}});var N,$,m1=h(()=>{"use strict";z();N=y`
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

    /* Motion. Durations follow Home Assistant's tokens, which drop to 1ms
       when the system asks for reduced motion. */
    --kc-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
    --kc-ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
    --kc-duration-press: 150ms;
    --kc-duration-fast: var(--ha-animation-duration-fast, 150ms);
    --kc-duration-normal: var(--ha-animation-duration-normal, 250ms);

    --kc-safe-bottom: var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));
    --kc-safe-top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));

    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    -webkit-font-smoothing: antialiased;
    -webkit-tap-highlight-color: transparent;
  }
`,$=y`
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

  /* Label icons after a product's name, such as gluten-free. */
  .label-icons {
    display: inline-flex;
    flex: none;
    align-self: center;
    gap: 2px;
    color: var(--kc-text-2);
    --mdc-icon-size: 18px;
  }
  .label-icon {
    display: inline-flex;
  }
  .chip > ha-svg-icon,
  .chip > .kc-icon {
    --mdc-icon-size: 18px;
    margin-inline-start: calc(var(--kc-space-1) * -1);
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
    padding: 0;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    border-radius: var(--kc-radius-m);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition:
      transform var(--kc-duration-press) var(--kc-ease-out),
      opacity var(--kc-duration-fast) ease;
  }
  .photo-pick:active:not(:disabled) {
    transform: scale(0.97);
  }
  .photo-pick:focus-visible {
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

  /* Loading placeholders. They show only once loading takes long enough to
     notice, so a fast answer doesn't flash them. */
  .kc-loading {
    animation: kc-appear var(--kc-duration-fast) ease-out 200ms backwards;
  }
  .kc-skeleton {
    animation: kc-pulse 1.2s ease-in-out infinite;
  }
  @keyframes kc-appear {
    from {
      opacity: 0;
    }
  }
  @keyframes kc-pulse {
    50% {
      opacity: 0.55;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .btn,
    .chip {
      transition-property: background-color, border-color, opacity;
    }
    .btn:active:not(:disabled),
    .chip:active,
    .photo-pick:active:not(:disabled) {
      transform: none;
    }
    .kc-skeleton {
      animation: none;
    }
  }
`});var S2,O5,k5,f0,h2,U,N7,Z2,z1=h(()=>{"use strict";z();S5();p1();q();m1();S2=[],O5=0,k5=L=>{O5=L},f0=L=>S2.push(L),h2=L=>{let H=S2.indexOf(L);H!==-1&&S2.splice(H,1)},U=L=>{let H=L.duration??(L.action?6e3:4e3),C=S2[S2.length-1];if(C){C.showToast({...L,duration:H});return}let V=document.querySelector("home-assistant");if(V){V.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:L.message,duration:H,dismissable:!0,bottomOffset:O5,action:L.action&&{text:L.action.text,action:L.action.run}},bubbles:!0,composed:!0}));return}let r=document.querySelector("kc-toast-stack");r||(r=document.createElement("kc-toast-stack"),r.classList.add("page"),document.body.append(r)),r.style.setProperty("--kc-toast-offset",`${O5}px`),r.showToast({...L,duration:H})},N7=0,Z2=class extends b{constructor(){super(...arguments);this.items=[];this.timers=new Map}showToast(C){let V=C.duration??4e3,r={...C,id:++N7,shown:!1,until:performance.now()+V};this.items.forEach(e=>this.hide(e.id)),this.items=[...this.items,r],requestAnimationFrame(()=>requestAnimationFrame(()=>{r.shown=!0,this.requestUpdate()})),this.timers.set(r.id,window.setTimeout(()=>this.hide(r.id),V))}release(){let C=performance.now(),V=this.items.filter(r=>this.timers.has(r.id));return V.forEach(r=>this.hide(r.id)),V.map(({message:r,action:e,until:M})=>({message:r,action:e,duration:Math.max(2e3,M-C)}))}hide(C){window.clearTimeout(this.timers.get(C)),this.timers.delete(C);let V=this.items.find(r=>r.id===C);if(!V||!V.shown){this.items=this.items.filter(r=>r.id!==C);return}V.shown=!1,this.requestUpdate(),window.setTimeout(()=>{this.items=this.items.filter(r=>r.id!==C)},200)}disconnectedCallback(){super.disconnectedCallback(),this.timers.forEach(C=>window.clearTimeout(C)),this.timers.clear(),this.items=[]}render(){return p`<div class="stack" role="status" aria-live="polite">
      ${v2(this.items,C=>C.id,C=>p`<div class="toast ${C.shown?"shown":""}">
            <span class="message">${C.message}</span>
            ${C.action?p`<button
                  type="button"
                  class="action"
                  @click=${()=>{C.action.run(),this.hide(C.id)}}
                >
                  ${C.action.text}
                </button>`:""}
          </div>`)}
    </div>`}};Z2.styles=[N,$,y`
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
    `],v([c()],Z2.prototype,"items",2);D("kc-toast-stack",Z2)});var E0,P5,R0,T5=h(()=>{"use strict";E0=async(L,H,C=.85)=>{let V=await createImageBitmap(L),r=Math.min(1,H/Math.max(V.width,V.height)),e=document.createElement("canvas");return e.width=Math.round(V.width*r),e.height=Math.round(V.height*r),e.getContext("2d").drawImage(V,0,0,e.width,e.height),V.close(),e.toDataURL("image/jpeg",C)},P5=(L,H,C,V=800)=>{let r=Math.min(H,C),e=Math.min(V,r),M=document.createElement("canvas");return M.width=e,M.height=e,M.getContext("2d").drawImage(L,(H-r)/2,(C-r)/2,r,r,0,0,e,e),M.toDataURL("image/jpeg",.85)},R0=async L=>{let H=await createImageBitmap(L);try{return P5(H,H.width,H.height)}finally{H.close()}}});var H5,r2,V5,L5,B5=h(()=>{"use strict";z();X();q();H5=async()=>{if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return"insecure";try{return await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}}})}catch(L){let H=L?.name;return H==="NotAllowedError"||H==="SecurityError"?"denied":H==="NotFoundError"||H==="OverconstrainedError"?"nocamera":"error"}},r2=L=>L?.getTracks().forEach(H=>H.stop()),V5=async(L,H)=>{L.srcObject=H;try{await L.play()}catch{}let C=H.getVideoTracks()[0];return C?.applyConstraints({advanced:[{focusMode:"continuous"}]}).catch(()=>{}),C},L5=(L,H,C)=>{let V={insecure:[C0,"The camera needs a secure connection",`Browsers only allow the camera on https:// addresses. Open Home Assistant through its https address, for example through Home Assistant Cloud. ${H}`,!1],denied:[$2,"Camera access is off","Allow the camera for Home Assistant in your browser or phone settings, then try again.",!0],nocamera:[$2,"No camera found",H,!1],error:[$2,"The camera didn't start","Another app may be using it. Close it, then try again.",!0]},[r,e,M,t]=V[L];return p`<div class="problem" role="alert">
    ${Z(r)}
    <p class="title">${e}</p>
    <p class="text">${M}</p>
    ${t?p`<button type="button" class="btn neutral" @click=${C}>Try again</button>`:l}
  </div>`}});var F0,U7,W7,e5,r5,E5=h(()=>{"use strict";F0="cubic-bezier(0.4, 0, 0.2, 1)",U7=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,W7=()=>{},e5=L=>L.addEventListener("touchstart",W7,{passive:!0}),r5=class{constructor(H,C){this.host=H;this.source=C;this.running=new Map;H.addController(this)}all(H){return[...this.host.renderRoot.querySelectorAll(`[data-${H}]`)]}hostUpdate(){let H=this.source();if(H===this.seen)return;let C=this.seen===void 0;this.seen=H,!(C||H===void 0)&&(this.items=new Map(this.all("flip").map(V=>[V.dataset.flip,V.getBoundingClientRect()])),this.boxes=new Map(this.all("flip-box").map(V=>[V.dataset.flipBox,V.getBoundingClientRect().height])),this.running.forEach((V,r)=>{r.cancel(),V?.()}),this.running.clear())}hostUpdated(){let H=this.items,C=this.boxes;if(this.items=this.boxes=void 0,!H?.size||!C)return;let V=U7(),r=window.innerHeight,e=this.all("flip"),M=e.map(a=>a.getBoundingClientRect()),t=this.all("flip-box"),i=t.map(a=>a.getBoundingClientRect().height),o=t.map(a=>getComputedStyle(a).borderBottomLeftRadius),n=new Map;e.forEach((a,A)=>{let d=H.get(a.dataset.flip);d&&n.set(a,d.top-M[A].top)}),e.forEach((a,A)=>{let d=a.parentElement?.closest("[data-flip]");if(!n.has(a)){if(d&&!n.has(d))return;this.play(a,[{opacity:0},{opacity:1}],200,"ease-out");return}if(V)return;let m=n.get(a)-(d?n.get(d)??0:0),s=M[A],x=s.bottom<0&&s.bottom+m<0||s.top>r&&s.top+m>r;Math.abs(m)<1||x||this.play(a,[{transform:`translateY(${m}px)`},{transform:"none"}])}),!V&&t.forEach((a,A)=>{let d=C.get(a.dataset.flipBox);if(d===void 0)return;let m=Math.round(d-i[A]);if(Math.abs(m)<1)return;let s=x=>`inset(0 0 ${x}px 0 round ${o[A]})`;m>0?(a.style.height=`${d}px`,a.style.marginBottom=`${-m}px`,this.play(a,[{clipPath:s(0)},{clipPath:s(m)}],250,F0,()=>{a.style.height="",a.style.marginBottom=""})):this.play(a,[{clipPath:s(-m)},{clipPath:s(0)}])})}play(H,C,V=250,r=F0,e){let M=H.animate(C,{duration:V,easing:r});this.running.set(M,e),M.addEventListener("finish",()=>{this.running.delete(M)&&e?.()})}}});var I0,R5,_0,G7,c1,O2=h(()=>{"use strict";z();p1();X();q();m1();E5();z1();I0="(max-width: 600px)",R5=q1(I0),_0=q1(`${300}ms`),G7=q1(`${200}ms`),c1=class extends b{constructor(){super();this.open=!1;this.heading="";this.hideHeading=!1;e5(this)}connectedCallback(){super.connectedCallback(),this.toggleAttribute("no-footer",!this.querySelector(":scope > [slot=footer]"))}showToast(C){this.toasts?.showToast(C)}close(){if(!this.dialog?.open||this.closing)return;this.dataset.state="closing",this.drag=void 0,this.panel.style.transition="",this.panel.style.transform="";let C=this.toasts?.release()??[];h2(this),C.forEach(V=>U(V)),this.closing=window.setTimeout(()=>{this.closing=void 0,this.dialog.close(),delete this.dataset.state,this.open=!1,w1(this,"closed")},200)}show(){if(this.closing)window.clearTimeout(this.closing),this.closing=void 0;else{if(this.dialog.open)return;this.dataset.state="entering",this.dialog.showModal(),getComputedStyle(this.panel).transform}h2(this),f0(this),this.dataset.state="open"}updated(C){C.has("open")&&(this.open?this.show():this.close())}disconnectedCallback(){super.disconnectedCallback(),h2(this),window.clearTimeout(this.closing)}onCancel(C){C.preventDefault(),this.close()}onPointerDown(C){if(!matchMedia(I0).matches||this.drag||this.closing||C.button!==0||C.target.closest("button, a, input, ha-icon-button"))return;let V=Math.max(0,new DOMMatrix(getComputedStyle(this.panel).transform).m42);this.drag={y:C.clientY,t:performance.now(),dy:0,id:C.pointerId,from:V},C.currentTarget.setPointerCapture(C.pointerId),this.panel.style.transition="none",V&&(this.panel.style.transform=`translateY(${V}px)`)}onPointerMove(C){if(!this.drag||C.pointerId!==this.drag.id)return;let V=C.clientY-this.drag.y;this.drag.dy=V;let r=this.drag.from+V,e=r>0?r:-Math.sqrt(-r)*2;this.panel.style.transform=`translateY(${e}px)`}onPointerUp(C){if(!this.drag||C.pointerId!==this.drag.id)return;let{dy:V,t:r}=this.drag;this.drag=void 0,this.panel.style.transition="";let e=V/(performance.now()-r);V>120||V>10&&e>.5?this.close():this.panel.style.transform=""}render(){return p`<dialog
      aria-label=${this.heading}
      @cancel=${this.onCancel}
      @close=${()=>{this.open&&!this.closing&&(delete this.dataset.state,this.open=!1,h2(this),w1(this,"closed"))}}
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
            <h2 class=${this.hideHeading?"visually-hidden":""}>
              <span class="heading-text">${this.heading}</span><slot name="heading-end"></slot>
            </h2>
            <slot name="header-actions"></slot>
            ${E(z2,"Close",()=>this.close(),"close")}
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
    </dialog>`}};c1.styles=[N,$,y`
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
        /* clip, not hidden: a hidden box can still be scrolled, and WebKit scrolls
           it to show the focused close button while the panel is still below the
           screen, which throws the panel up past its place until the slide ends.
           hidden stays as the fallback for iOS before 16. */
        overflow: hidden;
        overflow: clip;
        color: var(--kc-text);
      }
      dialog::backdrop {
        background: transparent;
      }
      /* The scrim and the panel move as one: same duration, same curve. */
      .scrim {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
        opacity: 0;
        transition: opacity ${_0} var(--kc-ease-drawer);
      }
      .panel {
        position: absolute;
        display: flex;
        flex-direction: column;
        background: var(--kc-surface);
        box-shadow: 0 8px 40px rgba(0, 0, 0, 0.24);
        transition: transform ${_0} var(--kc-ease-drawer);
        overflow: hidden;
        overflow: clip;
        isolation: isolate;
      }
      :host([data-state="open"]) .scrim {
        opacity: 1;
      }
      :host([data-state="closing"]) .scrim,
      :host([data-state="closing"]) .panel {
        transition-duration: ${G7};
      }

      /* Phones: a bottom sheet. */
      @media ${R5} {
        .panel {
          left: 0;
          right: 0;
          bottom: 0;
          max-height: calc(100dvh - var(--kc-safe-top) - var(--kc-space-6));
          border-radius: var(--kc-radius-sheet) var(--kc-radius-sheet) 0 0;
          transform: translateY(100%);
          /* Surface below the bottom edge, so pulling the sheet up opens no gap. */
          box-shadow:
            0 120px 0 0 var(--kc-surface),
            0 8px 40px rgba(0, 0, 0, 0.24);
        }
        .footer {
          padding-bottom: calc(var(--kc-space-3) + var(--kc-safe-bottom));
        }
        :host([no-footer]) .body {
          padding-bottom: calc(var(--kc-space-5) + var(--kc-safe-bottom));
        }
      }
      /* Wide screens: a side sheet. */
      @media not ${R5} {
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
      @media not ${R5} {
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
        display: flex;
        align-items: center;
        gap: var(--kc-space-2);
        margin: 0;
        font-size: var(--kc-font-xl);
        font-weight: var(--kc-weight-normal);
        line-height: 1.25;
      }
      .heading-text {
        min-width: 0;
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

      /* Reduced motion: a short fade, no slide. */
      @media (prefers-reduced-motion: reduce) {
        .panel {
          transform: none;
          opacity: 0;
        }
        .panel,
        .scrim,
        :host([data-state="closing"]) .panel,
        :host([data-state="closing"]) .scrim {
          transition: opacity var(--kc-duration-fast) ease-out;
        }
        :host([data-state="open"]) .panel {
          opacity: 1;
        }
      }
    `],v([P({type:Boolean,reflect:!0})],c1.prototype,"open",2),v([P()],c1.prototype,"heading",2),v([P({type:Boolean,attribute:"hide-heading"})],c1.prototype,"hideHeading",2),v([K("dialog")],c1.prototype,"dialog",2),v([K(".panel")],c1.prototype,"panel",2),v([K("kc-toast-stack")],c1.prototype,"toasts",2);D("kc-sheet",c1)});var N0={};u7(N0,{KcPhotoCapture:()=>M1,takeProductPhoto:()=>Q7});var M1,Q7,$0=h(()=>{"use strict";z();p1();X();q();T5();B5();m1();O2();M1=class extends b{constructor(){super(...arguments);this.view="starting";this.run=0;this.onVisibility=()=>{document.hidden?this.stopCamera():(this.view==="live"||this.view==="starting")&&this.startCamera()}}take(){return this.photo=void 0,this.error=void 0,this.startCamera(),new Promise(C=>this.resolve=C)}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibility)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisibility),this.stopCamera()}async startCamera(){this.stopCamera();let C=++this.run;this.view="starting";let V=await H5();if(C!==this.run){typeof V!="string"&&r2(V);return}if(typeof V=="string"){this.view=V;return}this.stream=V,this.view="live",await this.updateComplete;let e=(await V5(this.video,V))?.getCapabilities?.()??{};this.torch=e.torch?!1:void 0}stopCamera(){this.run++,r2(this.stream),this.stream=void 0,this.torch=void 0,this.video&&(this.video.srcObject=null)}shoot(){let C=this.video;C?.videoWidth&&(this.photo=P5(C,C.videoWidth,C.videoHeight),I("light"),this.stopCamera(),this.view="review")}async fromLibrary(C){let V=C.target,r=V.files?.[0];if(V.value="",!!r)try{this.photo=await R0(r),this.error=void 0,this.stopCamera(),this.view="review"}catch{this.error="Couldn't open that photo. Try another one."}}async toggleTorch(){let C=this.stream?.getVideoTracks()[0];if(!C||this.torch===void 0)return;let V=!this.torch;try{await C.applyConstraints({advanced:[{torch:V}]}),this.torch=V}catch{this.torch=void 0}}finish(C){let V=this.resolve;this.resolve=void 0,this.stopCamera(),V?.(C),C&&this.sheet?.close()}render(){let C=this.view==="live"||this.view==="starting";return p`<kc-sheet open heading="Product photo" @closed=${()=>this.finish(null)}>
      <div class="frame ${C||this.view==="review"?"dark":""}">
        ${this.view==="review"&&this.photo?p`<img src=${this.photo} alt="The photo you took" />`:C?p`<video
                  playsinline
                  muted
                  autoplay
                  aria-hidden="true"
                  @playing=${V=>V.target.classList.add("playing")}
                ></video>
                ${this.view==="starting"?p`<p class="hint">Starting the camera…</p>`:l}
                ${this.torch!==void 0?p`<button
                      type="button"
                      class="torch"
                      aria-pressed=${this.torch?"true":"false"}
                      aria-label="Torch"
                      @click=${this.toggleTorch}
                    >
                      ${Z(this.torch?G2:Q2)}
                    </button>`:l}`:L5(this.view,"Choose a photo from the library instead.",()=>this.startCamera())}
      </div>
      ${this.error?p`<p class="notice error" role="alert">${this.error}</p>`:l}

      ${this.view==="review"?p`<div class="controls review">
            <button type="button" class="btn neutral big" @click=${()=>this.startCamera()}>Retake</button>
            <button type="button" class="btn filled big" @click=${()=>this.finish(this.photo??null)}>
              Use photo
            </button>
          </div>`:p`<div class="controls">
            <label class="btn neutral library">
              ${Z(X3)} Library
              <input type="file" accept="image/*" @change=${this.fromLibrary} />
            </label>
            <button
              type="button"
              class="shutter"
              aria-label="Take photo"
              ?disabled=${this.view!=="live"}
              @click=${this.shoot}
            ></button>
            <span class="spacer"></span>
          </div>`}
    </kc-sheet>`}};M1.styles=[N,$,y`
      .frame {
        position: relative;
        aspect-ratio: 1;
        width: min(100%, 60vh);
        margin: 0 auto;
        border-radius: var(--kc-radius-xl);
        overflow: hidden;
        background: var(--kc-fill);
        isolation: isolate;
      }
      .frame.dark {
        background: #000;
      }
      video,
      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      /* The picture fades up from black once the camera delivers it. The photo
         you took shows at once: it is the frame you just saw. */
      video {
        opacity: 0;
        transition: opacity 200ms ease-out;
      }
      video.playing {
        opacity: 1;
      }
      .hint {
        position: absolute;
        inset: auto 0 var(--kc-space-3);
        margin: 0;
        text-align: center;
        color: #fff;
        font-size: var(--kc-font-m);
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
      .controls {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: var(--kc-space-3);
        margin-top: var(--kc-space-5);
      }
      .controls.review {
        grid-template-columns: 1fr 1fr;
      }
      .library {
        justify-self: start;
        position: relative;
      }
      .library input {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
        pointer-events: none;
      }
      .library:focus-within:has(input:focus-visible) {
        outline: 2px solid var(--kc-primary);
        outline-offset: 2px;
      }
      .shutter {
        width: 72px;
        height: 72px;
        border-radius: 50%;
        border: 4px solid var(--kc-text);
        background: var(--kc-primary);
        background-clip: content-box;
        padding: 4px;
        cursor: pointer;
        touch-action: manipulation;
        transition: transform var(--kc-duration-press) var(--kc-ease-out);
      }
      .shutter:active:not(:disabled) {
        transform: scale(0.95);
      }
      .shutter:disabled {
        opacity: 0.4;
        cursor: default;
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
      }
      @media (prefers-reduced-motion: reduce) {
        .torch:active,
        .shutter:active:not(:disabled) {
          transform: none;
        }
      }
      .problem .text {
        margin: 0 0 var(--kc-space-2);
        font-size: var(--kc-font-m);
        line-height: 1.45;
        max-width: 36ch;
      }
    `],v([c()],M1.prototype,"view",2),v([c()],M1.prototype,"photo",2),v([c()],M1.prototype,"torch",2),v([c()],M1.prototype,"error",2),v([K("video")],M1.prototype,"video",2),v([K("kc-sheet")],M1.prototype,"sheet",2);D("kc-photo-capture",M1);Q7=async()=>{let L=document.createElement("kc-photo-capture");document.body.append(L),await L.updateComplete;try{return await L.take()}finally{window.setTimeout(()=>L.remove(),400)}}});z();p1();S5();X();var _=L=>typeof L=="object"&&L&&"code"in L?String(L.code):void 0,Y=(L,H)=>L.connection.sendMessagePromise(H),A0=(L,H)=>L.connection.subscribeMessage(H,{type:"kitchen/subscribe"}),j2=(L,H=50,C)=>Y(L,{type:"kitchen/history",limit:H,...C?{before:C}:{}}),F7=[700,1500],_7=new Set(["invalid_format","lookup_failed"]),D7=(L,H)=>new Promise(C=>{let V=L.connection;if(V.connected!==!1||!V.addEventListener){setTimeout(C,H);return}let r=()=>{clearTimeout(e),V.removeEventListener?.("ready",r),C()},e=setTimeout(r,5e3);V.addEventListener("ready",r)}),I7=async(L,H)=>{for(let C of[...F7,void 0])try{return await Y(L,H)}catch(V){let r=_(V);if(C===void 0||r&&_7.has(r))throw V;await D7(L,C)}throw new Error("unreachable")},n0=(L,H)=>I7(L,{type:"kitchen/lookup",barcode:H}),d0=(L,H,C)=>Y(L,{type:"kitchen/suggest_expiry",..."productId"in H?{product_id:H.productId}:{category:H.category},location:C}),p0=(L,H)=>{let C={type:"kitchen/add"};for(let[V,r]of Object.entries(H))r!=null&&(C[V]=r);return Y(L,C)},c2=(L,H,C)=>Y(L,{type:"kitchen/update_product",product_id:H,...C}),C2=(L,H,C)=>Y(L,{type:"kitchen/set_photo",product_id:H,image:C}),m0=(L,H)=>Y(L,{type:"kitchen/delete_product",product_id:H}),W1=(L,H,C)=>Y(L,{type:"kitchen/consume",package_id:H,...C!==void 0?{amount:C}:{}}),l0=(L,H)=>Y(L,{type:"kitchen/discard",package_id:H}),s0=(L,H,C)=>Y(L,{type:"kitchen/move",package_id:H,location:C}),v0=(L,H,C)=>Y(L,{type:"kitchen/open",package_id:H,...C?{on:C}:{}}),K2=(L,H,C)=>Y(L,{type:"kitchen/edit",package_id:H,...C}),H2=(L,H)=>Y(L,{type:"kitchen/undo",event_id:H}),f5=(L,H,C)=>Y(L,{type:"kitchen/read_date",image:H,...C?{product_name:C}:{}}),x0=async(L,H)=>{let C=new Set(H.map(r=>r.id)),{events:V}=await j2(L,Math.max(10,H.length*2));return V.filter(r=>r.type==="added"&&C.has(r.package_id)).map(r=>r.id)},a0,c0=L=>(a0??=f5(L,"").then(()=>!0,H=>_(H)!=="not_configured"&&_(H)!=="unknown_command"),a0);z1();var k0=L=>{let[H,C,V]=L.split("-").map(Number);return new Date(H,C-1,V)},R=L=>`${L.getFullYear()}-${String(L.getMonth()+1).padStart(2,"0")}-${String(L.getDate()).padStart(2,"0")}`,J=()=>{let L=new Date;return new Date(L.getFullYear(),L.getMonth(),L.getDate())},l1=(L,H)=>new Date(L.getFullYear(),L.getMonth(),L.getDate()+H),f2=(L,H)=>{let C=new Date(L.getFullYear(),L.getMonth()+H,1),V=new Date(C.getFullYear(),C.getMonth()+1,0).getDate();return C.setDate(Math.min(L.getDate(),V)),C},Y2=L=>L===null?null:Math.round((k0(L).getTime()-J().getTime())/864e5),y0=(L,H=2)=>{let C=Y2(L);return C===null?"none":C<0?"expired":C===0?"today":C<=H?"soon":"ok"},y5=L=>L?.locale?.language||L?.language||navigator.language||"en",g0=new Map,b0=(L,H)=>{let C=L+JSON.stringify(H),V=g0.get(C);if(!V){try{V=new Intl.DateTimeFormat(L,H)}catch{V=new Intl.DateTimeFormat("en",H)}g0.set(C,V)}return V},r1=(L,H,C=!1)=>{let V=k0(H),r=V.getFullYear()===J().getFullYear();return b0(y5(L),{day:"numeric",month:"short",...r?{}:{year:"numeric"},...C?{weekday:"short"}:{}}).format(V)},w0=(L,H)=>{let C=L?.locale?.time_format,V=C==="am_pm"?!0:C==="24"?!1:void 0;return b0(y5(L),{hour:V===!1?"2-digit":"numeric",minute:"2-digit",hour12:V}).format(H)},P0=(L,H)=>{let C=Y2(H);return C===null||H===null?"No date":C<-1?`Expired ${-C} days ago`:C===-1?"Expired yesterday":C===0?"Expires today":C===1?"Expires tomorrow":C<7?`Expires in ${C} days`:`Expires ${r1(L,H)}`},X2=(L,H)=>{let C=Y2(H);if(C===null||H===null)return"No expiry date";let V=r1(L,H,!0);return C<-1?`Expired ${-C} days ago, ${V}`:C===-1?`Expired yesterday, ${V}`:C===0?`Expires today, ${V}`:C===1?`Expires tomorrow, ${V}`:C<14?`Expires in ${C} days, ${V}`:`Expires ${V}`},b5=(L,H)=>{let C=-(Y2(H)??0);return C<=0?"today":C===1?"yesterday":C<7?`${C} days ago`:`on ${r1(L,H)}`},s1={fridge:"Fridge",freezer:"Freezer",pantry:"Pantry"},v1=L=>`the ${L}`,O0=new Map,C1=(L,H)=>{let C=y5(L),V=O0.get(C);return V||(V=new Intl.NumberFormat(C,{maximumFractionDigits:2}),O0.set(C,V)),V.format(H)},x1=L=>!L||L.unit==="pcs",g2=(L,H,C)=>x1(H)&&C===1?"":`${C1(L,C)} ${H?.unit??"pcs"}`,J2=(L,H)=>{if(!(!H||!L)){for(let C of Object.values(L.states))if(C.entity_id.startsWith("person.")&&C.attributes.user_id===H)return C.attributes.friendly_name;if(L.user?.id===H)return L.user.name}},e1=L=>L.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l").replace(/ß/g,"ss");q();var $7=(L,H)=>({text:"Undo",run:()=>H2(L,H).then(()=>{},C=>U({message:_(C)==="undo_conflict"?"Can't undo: it changed since":"Couldn't undo. Try again."}))}),w5=L=>x1(L.product)&&L.packages[0].quantity>1,T0=async(L,H)=>{let C=H.packages[0],V=H.product?.name??"it",r=w5(H);try{let{event_id:e}=await W1(L,C.id,r?1:void 0);I("success"),U({message:r?`Used one ${V}`:`Used up ${V}`,action:$7(L,e)})}catch{I("failure"),U({message:`Couldn't use ${V}. Try again.`})}};z();X();q();z();X();q();var L2={gluten_free:{name:"Gluten-free",icon:R3}},B0=Object.keys(L2),O1=L=>B0.filter(H=>L?.includes(H)),P1=L=>{let H=O1(L?.labels);return H.length?p`<span class="label-icons"
    >${H.map(C=>p`<span class="label-icon" title=${L2[C].name}
          >${Z(L2[C].icon)}<span class="visually-hidden">${L2[C].name}</span></span
        >`)}</span
  >`:l},C5=(L,H)=>p`<div class="chips" role="group" aria-label="Labels">
    ${B0.map(C=>{let V=L.includes(C);return p`<button
        type="button"
        class="chip"
        aria-pressed=${V?"true":"false"}
        @click=${()=>H(V?L.filter(r=>r!==C):O1([...L,C]))}
      >
        ${Z(L2[C].icon)} ${L2[C].name}
      </button>`})}
  </div>`;z();X();q();var q7=[[/ice.?cream|frozen.?dessert|lody|eis\b/i,Y3],[/egg|jaj|eier/i,z3],[/milk|mlek|milch|kefir|buttermilk|maślank|drink|beverage|juice|sok\b|saft/i,U3],[/dairy|yog|skyr|cheese|ser\b|käse|kase|twar|quark|butter|masł|masl/i,N3],[/sausage|wurst|kiełb|kielb|ham|szynk|schinken/i,i0],[/meat|chicken|kurcz|beef|pork|mięs|mies|fleisch|poultry/i,Q3],[/fish|ryb|fisch|salmon|łoś/i,G3],[/vegetable|warzyw|gemüse|spinach|szpinak|carrot|salad|sałat|kraut|ogór|ogor|pickle/i,D3],[/fruit|owoc|obst|berr|apple|jabł/i,j3],[/bread|chleb|brot|bun|bułk|brezel|pretzel|tortilla|bakery/i,_3],[/pasta|makaron|nudel|noodle|pierog|dumpling|flour|mąka|mehl|rice|ryż/i,e0],[/water|wod|soda|beer|piwo|bottle/i,F3],[/peanut|nut|orzech|nuss|spread/i,M0],[/snack|crisp|chips|cookie|biscuit|ciast|keks|chocolate|czekol|candy|sweet/i,$3]],j7=L=>{let H=`${L?.category??""} ${L?.name??""}`;return q7.find(([C])=>C.test(H))?.[1]??q3},G1=(L,H)=>p`<div
    class="thumb ${L?.image_url?"photo":""}"
    style=${H?`width:${H}px;height:${H}px`:l}
    aria-hidden="true"
  >
    ${L?.image_url?p`<img
          src=${L.image_url}
          alt=""
          loading="lazy"
          decoding="async"
          referrerpolicy="no-referrer"
          @error=${C=>C.target.hidden=!0}
        />`:Z(j7(L))}
  </div>`,e2=L=>{if("showPicker"in HTMLInputElement.prototype)try{L.showPicker()}catch{}},M2=(L,H,C,V=!1)=>p`<button
    type="button"
    class="photo-pick ${V?"busy":""}"
    aria-label=${L?.image_url?"Change photo":"Add photo"}
    ?disabled=${V}
    @click=${async()=>{let{takeProductPhoto:r}=await Promise.resolve().then(()=>($0(),N0)),e=await r();e&&C(e)}}
  >
    ${G1(L,H)}
    <span class="photo-badge" aria-hidden="true">${Z(U2)}</span>
  </button>`;var K7={fridge:q2,freezer:o0,pantry:W3},U0=(L,H,C={})=>{let{product:V}=H,r=V?.name??"Unknown product",e=H.packages.length,M=e>1?`\xD7${e}`:g2(L,V,H.packages[0].quantity),t=w5(H);return p`<li class="row" data-flip=${H.key}>
    <button type="button" class="row-main" @click=${()=>C.onOpen?.(H)}>
      ${G1(V)}
      <span class="text">
        <span class="name"
          ><span class="name-text">${r}</span>${P1(V)}${M?p`<span class="count">${M}</span>`:l}</span
        >
        <span class="sub">
          ${C.showLocation?p`<span class="where" title=${s1[H.location]}
                >${Z(K7[H.location])}<span class="visually-hidden"
                  >${s1[H.location]}</span
                ></span
              >`:l}
          <span class="when status-${H.status}">${P0(L,H.expires)}</span>${H.opened?p`<span class="opened">, opened</span>`:l}
        </span>
      </span>
    </button>
    ${C.trailing??(C.onQuickUse?E(t?L0:W2,t?`Use one ${r}`:`${r} used up`,()=>C.onQuickUse(H),"quick"):l)}
  </li>`},W0=y`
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
  /* On touch the press shows after a moment, so a thumb scrolling the list
     doesn't light up every row it starts on. */
  @media (pointer: coarse) {
    .row-main:active {
      transition-delay: 80ms;
    }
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
`;z1();z();p1();D1();u5();Z5();var z0=D2(class extends Y1{constructor(){super(...arguments),this.key=l}render(L,H){return this.key=L,H}update(L,[H,C]){return H!==this.key&&(I2(L),this.key=H),C}});X();O2();T5();z1();q();z();p1();X();q();m1();B5();function Y7(L,H){var C=Object.setPrototypeOf;C?C(L,H):L.__proto__=H}function X7(L,H){H===void 0&&(H=L.constructor);var C=Error.captureStackTrace;C&&C(L,H)}var J7=(function(){var L=function(C,V){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,e){r.__proto__=e}||function(r,e){for(var M in e)Object.prototype.hasOwnProperty.call(e,M)&&(r[M]=e[M])},L(C,V)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),G0=(function(L){J7(H,L);function H(C,V){var r=this.constructor,e=L.call(this,C,V)||this;return Object.defineProperty(e,"name",{value:r.name,enumerable:!1,configurable:!0}),Y7(e,r.prototype),X7(e),e}return H})(Error);var C9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),H9=(function(L){C9(H,L);function H(C){C===void 0&&(C=void 0);var V=L.call(this,C)||this;return V.message=C,V}return H.prototype.getKind=function(){var C=this.constructor;return C.kind},H.kind="Exception",H})(G0),H1=H9;var V9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),L9=(function(L){V9(H,L);function H(){return L!==null&&L.apply(this,arguments)||this}return H.kind="IllegalArgumentException",H})(H1),B=L9;var r9=(function(){function L(H){if(this.binarizer=H,H===null)throw new B("Binarizer must be non-null.")}return L.prototype.getWidth=function(){return this.binarizer.getWidth()},L.prototype.getHeight=function(){return this.binarizer.getHeight()},L.prototype.getBlackRow=function(H,C){return this.binarizer.getBlackRow(H,C)},L.prototype.getBlackMatrix=function(){return(this.matrix===null||this.matrix===void 0)&&(this.matrix=this.binarizer.getBlackMatrix()),this.matrix},L.prototype.isCropSupported=function(){return this.binarizer.getLuminanceSource().isCropSupported()},L.prototype.crop=function(H,C,V,r){var e=this.binarizer.getLuminanceSource().crop(H,C,V,r);return new L(this.binarizer.createBinarizer(e))},L.prototype.isRotateSupported=function(){return this.binarizer.getLuminanceSource().isRotateSupported()},L.prototype.rotateCounterClockwise=function(){var H=this.binarizer.getLuminanceSource().rotateCounterClockwise();return new L(this.binarizer.createBinarizer(H))},L.prototype.rotateCounterClockwise45=function(){var H=this.binarizer.getLuminanceSource().rotateCounterClockwise45();return new L(this.binarizer.createBinarizer(H))},L.prototype.toString=function(){try{return this.getBlackMatrix().toString()}catch{return""}},L})(),Q0=r9;var F5;(function(L){L[L.OTHER=0]="OTHER",L[L.PURE_BARCODE=1]="PURE_BARCODE",L[L.POSSIBLE_FORMATS=2]="POSSIBLE_FORMATS",L[L.TRY_HARDER=3]="TRY_HARDER",L[L.CHARACTER_SET=4]="CHARACTER_SET",L[L.ALLOWED_LENGTHS=5]="ALLOWED_LENGTHS",L[L.ASSUME_CODE_39_CHECK_DIGIT=6]="ASSUME_CODE_39_CHECK_DIGIT",L[L.ENABLE_CODE_39_EXTENDED_MODE=7]="ENABLE_CODE_39_EXTENDED_MODE",L[L.ASSUME_GS1=8]="ASSUME_GS1",L[L.RETURN_CODABAR_START_END=9]="RETURN_CODABAR_START_END",L[L.NEED_RESULT_POINT_CALLBACK=10]="NEED_RESULT_POINT_CALLBACK",L[L.ALLOWED_EAN_EXTENSIONS=11]="ALLOWED_EAN_EXTENSIONS"})(F5||(F5={}));var G=F5;var e9=(function(){function L(H){this.source=H}return L.prototype.getLuminanceSource=function(){return this.source},L.prototype.getWidth=function(){return this.source.getWidth()},L.prototype.getHeight=function(){return this.source.getHeight()},L})(),q0=e9;var M9=(function(){function L(){}return L.arraycopy=function(H,C,V,r,e){if(H===V&&C<r)for(r+=e-1,C+=e-1;e--;)V[r--]=H[C--];else for(;e--;)V[r++]=H[C++]},L.currentTimeMillis=function(){return Date.now()},L})(),j=M9;var t9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),i9=(function(L){t9(H,L);function H(){return L!==null&&L.apply(this,arguments)||this}return H.kind="IndexOutOfBoundsException",H})(H1),j0=i9;var o9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),a9=(function(L){o9(H,L);function H(C,V){C===void 0&&(C=void 0),V===void 0&&(V=void 0);var r=L.call(this,V)||this;return r.index=C,r.message=V,r}return H.kind="ArrayIndexOutOfBoundsException",H})(j0),_5=a9;var A9=function(L){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&L[H],V=0;if(C)return C.call(L);if(L&&typeof L.length=="number")return{next:function(){return L&&V>=L.length&&(L=void 0),{value:L&&L[V++],done:!L}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},n9=(function(){function L(){}return L.fill=function(H,C){for(var V=0,r=H.length;V<r;V++)H[V]=C},L.fillWithin=function(H,C,V,r){L.rangeCheck(H.length,C,V);for(var e=C;e<V;e++)H[e]=r},L.rangeCheck=function(H,C,V){if(C>V)throw new B("fromIndex("+C+") > toIndex("+V+")");if(C<0)throw new _5(C);if(V>H)throw new _5(V)},L.asList=function(){for(var H=[],C=0;C<arguments.length;C++)H[C]=arguments[C];return H},L.create=function(H,C,V){var r=Array.from({length:H});return r.map(function(e){return Array.from({length:C}).fill(V)})},L.createInt32Array=function(H,C,V){var r=Array.from({length:H});return r.map(function(e){return Int32Array.from({length:C}).fill(V)})},L.equals=function(H,C){if(!H||!C||!H.length||!C.length||H.length!==C.length)return!1;for(var V=0,r=H.length;V<r;V++)if(H[V]!==C[V])return!1;return!0},L.hashCode=function(H){var C,V;if(H===null)return 0;var r=1;try{for(var e=A9(H),M=e.next();!M.done;M=e.next()){var t=M.value;r=31*r+t}}catch(i){C={error:i}}finally{try{M&&!M.done&&(V=e.return)&&V.call(e)}finally{if(C)throw C.error}}return r},L.fillUint8Array=function(H,C){for(var V=0;V!==H.length;V++)H[V]=C},L.copyOf=function(H,C){return H.slice(0,C)},L.copyOfUint8Array=function(H,C){if(H.length<=C){var V=new Uint8Array(C);return V.set(H),V}return H.slice(0,C)},L.copyOfRange=function(H,C,V){var r=V-C,e=new Int32Array(r);return j.arraycopy(H,C,e,0,r),e},L.binarySearch=function(H,C,V){V===void 0&&(V=L.numberComparator);for(var r=0,e=H.length-1;r<=e;){var M=e+r>>1,t=V(C,H[M]);if(t>0)r=M+1;else if(t<0)e=M-1;else return M}return-r-1},L.numberComparator=function(H,C){return H-C},L})(),t2=n9;var d9=(function(){function L(){}return L.numberOfTrailingZeros=function(H){var C;if(H===0)return 32;var V=31;return C=H<<16,C!==0&&(V-=16,H=C),C=H<<8,C!==0&&(V-=8,H=C),C=H<<4,C!==0&&(V-=4,H=C),C=H<<2,C!==0&&(V-=2,H=C),V-(H<<1>>>31)},L.numberOfLeadingZeros=function(H){if(H===0)return 32;var C=1;return H>>>16||(C+=16,H<<=16),H>>>24||(C+=8,H<<=8),H>>>28||(C+=4,H<<=4),H>>>30||(C+=2,H<<=2),C-=H>>>31,C},L.toHexString=function(H){return H.toString(16)},L.toBinaryString=function(H){return String(parseInt(String(H),2))},L.bitCount=function(H){return H=H-(H>>>1&1431655765),H=(H&858993459)+(H>>>2&858993459),H=H+(H>>>4)&252645135,H=H+(H>>>8),H=H+(H>>>16),H&63},L.truncDivision=function(H,C){return Math.trunc(H/C)},L.parseInt=function(H,C){return C===void 0&&(C=void 0),parseInt(H,C)},L.MIN_VALUE_32_BITS=-2147483648,L.MAX_VALUE=Number.MAX_SAFE_INTEGER,L})(),D5=d9;var p9=(function(){function L(H,C){H===void 0?(this.size=0,this.bits=new Int32Array(1)):(this.size=H,C==null?this.bits=L.makeArray(H):this.bits=C)}return L.prototype.getSize=function(){return this.size},L.prototype.getSizeInBytes=function(){return Math.floor((this.size+7)/8)},L.prototype.ensureCapacity=function(H){if(H>this.bits.length*32){var C=L.makeArray(H);j.arraycopy(this.bits,0,C,0,this.bits.length),this.bits=C}},L.prototype.get=function(H){return(this.bits[Math.floor(H/32)]&1<<(H&31))!==0},L.prototype.set=function(H){this.bits[Math.floor(H/32)]|=1<<(H&31)},L.prototype.flip=function(H){this.bits[Math.floor(H/32)]^=1<<(H&31)},L.prototype.getNextSet=function(H){var C=this.size;if(H>=C)return C;var V=this.bits,r=Math.floor(H/32),e=V[r];e&=~((1<<(H&31))-1);for(var M=V.length;e===0;){if(++r===M)return C;e=V[r]}var t=r*32+D5.numberOfTrailingZeros(e);return t>C?C:t},L.prototype.getNextUnset=function(H){var C=this.size;if(H>=C)return C;var V=this.bits,r=Math.floor(H/32),e=~V[r];e&=~((1<<(H&31))-1);for(var M=V.length;e===0;){if(++r===M)return C;e=~V[r]}var t=r*32+D5.numberOfTrailingZeros(e);return t>C?C:t},L.prototype.setBulk=function(H,C){this.bits[Math.floor(H/32)]=C},L.prototype.setRange=function(H,C){if(C<H||H<0||C>this.size)throw new B;if(C!==H){C--;for(var V=Math.floor(H/32),r=Math.floor(C/32),e=this.bits,M=V;M<=r;M++){var t=M>V?0:H&31,i=M<r?31:C&31,o=(2<<i)-(1<<t);e[M]|=o}}},L.prototype.clear=function(){for(var H=this.bits.length,C=this.bits,V=0;V<H;V++)C[V]=0},L.prototype.isRange=function(H,C,V){if(C<H||H<0||C>this.size)throw new B;if(C===H)return!0;C--;for(var r=Math.floor(H/32),e=Math.floor(C/32),M=this.bits,t=r;t<=e;t++){var i=t>r?0:H&31,o=t<e?31:C&31,n=(2<<o)-(1<<i)&4294967295;if((M[t]&n)!==(V?n:0))return!1}return!0},L.prototype.appendBit=function(H){this.ensureCapacity(this.size+1),H&&(this.bits[Math.floor(this.size/32)]|=1<<(this.size&31)),this.size++},L.prototype.appendBits=function(H,C){if(C<0||C>32)throw new B("Num bits must be between 0 and 32");this.ensureCapacity(this.size+C);for(var V=C;V>0;V--)this.appendBit((H>>V-1&1)===1)},L.prototype.appendBitArray=function(H){var C=H.size;this.ensureCapacity(this.size+C);for(var V=0;V<C;V++)this.appendBit(H.get(V))},L.prototype.xor=function(H){if(this.size!==H.size)throw new B("Sizes don't match");for(var C=this.bits,V=0,r=C.length;V<r;V++)C[V]^=H.bits[V]},L.prototype.toBytes=function(H,C,V,r){for(var e=0;e<r;e++){for(var M=0,t=0;t<8;t++)this.get(H)&&(M|=1<<7-t),H++;C[V+e]=M}},L.prototype.getBitArray=function(){return this.bits},L.prototype.reverse=function(){for(var H=new Int32Array(this.bits.length),C=Math.floor((this.size-1)/32),V=C+1,r=this.bits,e=0;e<V;e++){var M=r[e];M=M>>1&1431655765|(M&1431655765)<<1,M=M>>2&858993459|(M&858993459)<<2,M=M>>4&252645135|(M&252645135)<<4,M=M>>8&16711935|(M&16711935)<<8,M=M>>16&65535|(M&65535)<<16,H[C-e]=M}if(this.size!==V*32){for(var t=V*32-this.size,i=H[0]>>>t,e=1;e<V;e++){var o=H[e];i|=o<<32-t,H[e-1]=i,i=o>>>t}H[V-1]=i}this.bits=H},L.makeArray=function(H){return new Int32Array(Math.floor((H+31)/32))},L.prototype.equals=function(H){if(!(H instanceof L))return!1;var C=H;return this.size===C.size&&t2.equals(this.bits,C.bits)},L.prototype.hashCode=function(){return 31*this.size+t2.hashCode(this.bits)},L.prototype.toString=function(){for(var H="",C=0,V=this.size;C<V;C++)(C&7)===0&&(H+=" "),H+=this.get(C)?"X":".";return H},L.prototype.clone=function(){return new L(this.size,this.bits.slice())},L.prototype.toArray=function(){for(var H=[],C=0,V=this.size;C<V;C++)H.push(this.get(C));return H},L})(),k1=p9;var m9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),l9=(function(L){m9(H,L);function H(){return L!==null&&L.apply(this,arguments)||this}return H.getFormatInstance=function(){return new H},H.kind="FormatException",H})(H1),t1=l9;var s9=function(L){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&L[H],V=0;if(C)return C.call(L);if(L&&typeof L.length=="number")return{next:function(){return L&&V>=L.length&&(L=void 0),{value:L&&L[V++],done:!L}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},f;(function(L){L[L.Cp437=0]="Cp437",L[L.ISO8859_1=1]="ISO8859_1",L[L.ISO8859_2=2]="ISO8859_2",L[L.ISO8859_3=3]="ISO8859_3",L[L.ISO8859_4=4]="ISO8859_4",L[L.ISO8859_5=5]="ISO8859_5",L[L.ISO8859_6=6]="ISO8859_6",L[L.ISO8859_7=7]="ISO8859_7",L[L.ISO8859_8=8]="ISO8859_8",L[L.ISO8859_9=9]="ISO8859_9",L[L.ISO8859_10=10]="ISO8859_10",L[L.ISO8859_11=11]="ISO8859_11",L[L.ISO8859_13=12]="ISO8859_13",L[L.ISO8859_14=13]="ISO8859_14",L[L.ISO8859_15=14]="ISO8859_15",L[L.ISO8859_16=15]="ISO8859_16",L[L.SJIS=16]="SJIS",L[L.Cp1250=17]="Cp1250",L[L.Cp1251=18]="Cp1251",L[L.Cp1252=19]="Cp1252",L[L.Cp1256=20]="Cp1256",L[L.UnicodeBigUnmarked=21]="UnicodeBigUnmarked",L[L.UTF8=22]="UTF8",L[L.ASCII=23]="ASCII",L[L.Big5=24]="Big5",L[L.GB18030=25]="GB18030",L[L.EUC_KR=26]="EUC_KR"})(f||(f={}));var v9=(function(){function L(H,C,V){for(var r,e,M=[],t=3;t<arguments.length;t++)M[t-3]=arguments[t];this.valueIdentifier=H,this.name=V,typeof C=="number"?this.values=Int32Array.from([C]):this.values=C,this.otherEncodingNames=M,L.VALUE_IDENTIFIER_TO_ECI.set(H,this),L.NAME_TO_ECI.set(V,this);for(var i=this.values,o=0,n=i.length;o!==n;o++){var a=i[o];L.VALUES_TO_ECI.set(a,this)}try{for(var A=s9(M),d=A.next();!d.done;d=A.next()){var m=d.value;L.NAME_TO_ECI.set(m,this)}}catch(s){r={error:s}}finally{try{d&&!d.done&&(e=A.return)&&e.call(A)}finally{if(r)throw r.error}}}return L.prototype.getValueIdentifier=function(){return this.valueIdentifier},L.prototype.getName=function(){return this.name},L.prototype.getValue=function(){return this.values[0]},L.getCharacterSetECIByValue=function(H){if(H<0||H>=900)throw new t1("incorect value");var C=L.VALUES_TO_ECI.get(H);if(C===void 0)throw new t1("incorect value");return C},L.getCharacterSetECIByName=function(H){var C=L.NAME_TO_ECI.get(H);if(C===void 0)throw new t1("incorect value");return C},L.prototype.equals=function(H){if(!(H instanceof L))return!1;var C=H;return this.getName()===C.getName()},L.VALUE_IDENTIFIER_TO_ECI=new Map,L.VALUES_TO_ECI=new Map,L.NAME_TO_ECI=new Map,L.Cp437=new L(f.Cp437,Int32Array.from([0,2]),"Cp437"),L.ISO8859_1=new L(f.ISO8859_1,Int32Array.from([1,3]),"ISO-8859-1","ISO88591","ISO8859_1"),L.ISO8859_2=new L(f.ISO8859_2,4,"ISO-8859-2","ISO88592","ISO8859_2"),L.ISO8859_3=new L(f.ISO8859_3,5,"ISO-8859-3","ISO88593","ISO8859_3"),L.ISO8859_4=new L(f.ISO8859_4,6,"ISO-8859-4","ISO88594","ISO8859_4"),L.ISO8859_5=new L(f.ISO8859_5,7,"ISO-8859-5","ISO88595","ISO8859_5"),L.ISO8859_6=new L(f.ISO8859_6,8,"ISO-8859-6","ISO88596","ISO8859_6"),L.ISO8859_7=new L(f.ISO8859_7,9,"ISO-8859-7","ISO88597","ISO8859_7"),L.ISO8859_8=new L(f.ISO8859_8,10,"ISO-8859-8","ISO88598","ISO8859_8"),L.ISO8859_9=new L(f.ISO8859_9,11,"ISO-8859-9","ISO88599","ISO8859_9"),L.ISO8859_10=new L(f.ISO8859_10,12,"ISO-8859-10","ISO885910","ISO8859_10"),L.ISO8859_11=new L(f.ISO8859_11,13,"ISO-8859-11","ISO885911","ISO8859_11"),L.ISO8859_13=new L(f.ISO8859_13,15,"ISO-8859-13","ISO885913","ISO8859_13"),L.ISO8859_14=new L(f.ISO8859_14,16,"ISO-8859-14","ISO885914","ISO8859_14"),L.ISO8859_15=new L(f.ISO8859_15,17,"ISO-8859-15","ISO885915","ISO8859_15"),L.ISO8859_16=new L(f.ISO8859_16,18,"ISO-8859-16","ISO885916","ISO8859_16"),L.SJIS=new L(f.SJIS,20,"SJIS","Shift_JIS"),L.Cp1250=new L(f.Cp1250,21,"Cp1250","windows-1250"),L.Cp1251=new L(f.Cp1251,22,"Cp1251","windows-1251"),L.Cp1252=new L(f.Cp1252,23,"Cp1252","windows-1252"),L.Cp1256=new L(f.Cp1256,24,"Cp1256","windows-1256"),L.UnicodeBigUnmarked=new L(f.UnicodeBigUnmarked,25,"UnicodeBigUnmarked","UTF-16BE","UnicodeBig"),L.UTF8=new L(f.UTF8,26,"UTF8","UTF-8"),L.ASCII=new L(f.ASCII,Int32Array.from([27,170]),"ASCII","US-ASCII"),L.Big5=new L(f.Big5,28,"Big5"),L.GB18030=new L(f.GB18030,29,"GB18030","GB2312","EUC_CN","GBK"),L.EUC_KR=new L(f.EUC_KR,30,"EUC_KR","EUC-KR"),L})(),i1=v9;var x9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),c9=(function(L){x9(H,L);function H(){return L!==null&&L.apply(this,arguments)||this}return H.kind="UnsupportedOperationException",H})(H1),i2=c9;var u9=(function(){function L(){}return L.decode=function(H,C){var V=this.encodingName(C);return this.customDecoder?this.customDecoder(H,V):typeof TextDecoder>"u"||this.shouldDecodeOnFallback(V)?this.decodeFallback(H,V):new TextDecoder(V).decode(H)},L.shouldDecodeOnFallback=function(H){return!1},L.encode=function(H,C){var V=this.encodingName(C);return this.customEncoder?this.customEncoder(H,V):typeof TextEncoder>"u"?this.encodeFallback(H):new TextEncoder().encode(H)},L.isBrowser=function(){return typeof window<"u"&&{}.toString.call(window)==="[object Window]"},L.encodingName=function(H){return typeof H=="string"?H:H.getName()},L.encodingCharacterSet=function(H){return H instanceof i1?H:i1.getCharacterSetECIByName(H)},L.decodeFallback=function(H,C){var V=this.encodingCharacterSet(C);if(L.isDecodeFallbackSupported(V)){for(var r="",e=0,M=H.length;e<M;e++){var t=H[e].toString(16);t.length<2&&(t="0"+t),r+="%"+t}return decodeURIComponent(r)}if(V.equals(i1.UnicodeBigUnmarked))return String.fromCharCode.apply(null,Array.from(new Uint16Array(H.buffer)));throw new i2("Encoding ".concat(this.encodingName(C)," not supported by fallback."))},L.isDecodeFallbackSupported=function(H){return H.equals(i1.UTF8)||H.equals(i1.ISO8859_1)||H.equals(i1.ASCII)},L.encodeFallback=function(H){for(var C=btoa(unescape(encodeURIComponent(H))),V=C.split(""),r=[],e=0;e<V.length;e++)r.push(V[e].charCodeAt(0));return new Uint8Array(r)},L})(),I5=u9;var Z9=(function(){function L(){}return L.castAsNonUtf8Char=function(H,C){C===void 0&&(C=null);var V=C?C.getName():this.ISO88591;return I5.decode(new Uint8Array([H]),V)},L.guessEncoding=function(H,C){if(C!=null&&C.get(G.CHARACTER_SET)!==void 0)return C.get(G.CHARACTER_SET).toString();for(var V=H.length,r=!0,e=!0,M=!0,t=0,i=0,o=0,n=0,a=0,A=0,d=0,m=0,s=0,x=0,O=0,k=H.length>3&&H[0]===239&&H[1]===187&&H[2]===191,S=0;S<V&&(r||e||M);S++){var u=H[S]&255;M&&(t>0?(u&128)===0?M=!1:t--:(u&128)!==0&&((u&64)===0?M=!1:(t++,(u&32)===0?i++:(t++,(u&16)===0?o++:(t++,(u&8)===0?n++:M=!1))))),r&&(u>127&&u<160?r=!1:u>159&&(u<192||u===215||u===247)&&O++),e&&(a>0?u<64||u===127||u>252?e=!1:a--:u===128||u===160||u>239?e=!1:u>160&&u<224?(A++,m=0,d++,d>s&&(s=d)):u>127?(a++,d=0,m++,m>x&&(x=m)):(d=0,m=0))}return M&&t>0&&(M=!1),e&&a>0&&(e=!1),M&&(k||i+o+n>0)?L.UTF8:e&&(L.ASSUME_SHIFT_JIS||s>=3||x>=3)?L.SHIFT_JIS:r&&e?s===2&&A===2||O*10>=V?L.SHIFT_JIS:L.ISO88591:r?L.ISO88591:e?L.SHIFT_JIS:M?L.UTF8:L.PLATFORM_DEFAULT_ENCODING},L.format=function(H){for(var C=[],V=1;V<arguments.length;V++)C[V-1]=arguments[V];var r=-1;function e(t,i,o,n,a,A){if(t==="%%")return"%";if(C[++r]!==void 0){t=n?parseInt(n.substr(1)):void 0;var d=a?parseInt(a.substr(1)):void 0,m;switch(A){case"s":m=C[r];break;case"c":m=C[r][0];break;case"f":m=parseFloat(C[r]).toFixed(t);break;case"p":m=parseFloat(C[r]).toPrecision(t);break;case"e":m=parseFloat(C[r]).toExponential(t);break;case"x":m=parseInt(C[r]).toString(d||16);break;case"d":m=parseFloat(parseInt(C[r],d||10).toPrecision(t)).toFixed(0);break}m=typeof m=="object"?JSON.stringify(m):(+m).toString(d);for(var s=parseInt(o),x=o&&o[0]+""=="0"?"0":" ";m.length<s;)m=i!==void 0?m+x:x+m;return m}}var M=/%(-)?(0?[0-9]+)?([.][0-9]+)?([#][0-9]+)?([scfpexd%])/g;return H.replace(M,e)},L.getBytes=function(H,C){return I5.encode(H,C)},L.getCharCode=function(H,C){return C===void 0&&(C=0),H.charCodeAt(C)},L.getCharAt=function(H){return String.fromCharCode(H)},L.SHIFT_JIS=i1.SJIS.getName(),L.GB2312="GB2312",L.ISO88591=i1.ISO8859_1.getName(),L.EUC_JP="EUC_JP",L.UTF8=i1.UTF8.getName(),L.PLATFORM_DEFAULT_ENCODING=L.UTF8,L.ASSUME_SHIFT_JIS=!1,L})(),K0=Z9;var S9=(function(){function L(H){H===void 0&&(H=""),this.value=H}return L.prototype.enableDecoding=function(H){return this.encoding=H,this},L.prototype.append=function(H){return typeof H=="string"?this.value+=H.toString():this.encoding?this.value+=K0.castAsNonUtf8Char(H,this.encoding):this.value+=String.fromCharCode(H),this},L.prototype.appendChars=function(H,C,V){for(var r=C;C<C+V;r++)this.append(H[r]);return this},L.prototype.length=function(){return this.value.length},L.prototype.charAt=function(H){return this.value.charAt(H)},L.prototype.deleteCharAt=function(H){this.value=this.value.substr(0,H)+this.value.substring(H+1)},L.prototype.setCharAt=function(H,C){this.value=this.value.substr(0,H)+C+this.value.substr(H+1)},L.prototype.substring=function(H,C){return this.value.substring(H,C)},L.prototype.setLengthToZero=function(){this.value=""},L.prototype.toString=function(){return this.value},L.prototype.insert=function(H,C){this.value=this.value.substring(0,H)+C+this.value.substring(H)},L})(),Q1=S9;var h9=(function(){function L(H,C,V,r){if(this.width=H,this.height=C,this.rowSize=V,this.bits=r,C==null&&(C=H),this.height=C,H<1||C<1)throw new B("Both dimensions must be greater than 0");V==null&&(V=H+31>>5),this.rowSize=V,r==null&&(this.bits=new Int32Array(this.rowSize*this.height))}return L.parseFromBooleanArray=function(H){for(var C=H.length,V=H[0].length,r=new L(V,C),e=0;e<C;e++)for(var M=H[e],t=0;t<V;t++)M[t]&&r.set(t,e);return r},L.parseFromString=function(H,C,V){if(H===null)throw new B("stringRepresentation cannot be null");for(var r=new Array(H.length),e=0,M=0,t=-1,i=0,o=0;o<H.length;)if(H.charAt(o)===`
`||H.charAt(o)==="\r"){if(e>M){if(t===-1)t=e-M;else if(e-M!==t)throw new B("row lengths do not match");M=e,i++}o++}else if(H.substring(o,o+C.length)===C)o+=C.length,r[e]=!0,e++;else if(H.substring(o,o+V.length)===V)o+=V.length,r[e]=!1,e++;else throw new B("illegal character encountered: "+H.substring(o));if(e>M){if(t===-1)t=e-M;else if(e-M!==t)throw new B("row lengths do not match");i++}for(var n=new L(t,i),a=0;a<e;a++)r[a]&&n.set(Math.floor(a%t),Math.floor(a/t));return n},L.prototype.get=function(H,C){var V=C*this.rowSize+(H>>5);return(this.bits[V]>>>(H&31)&1)!==0},L.prototype.set=function(H,C){var V=C*this.rowSize+(H>>5);this.bits[V]|=1<<(H&31)&4294967295},L.prototype.unset=function(H,C){var V=C*this.rowSize+(H>>5);this.bits[V]&=~(1<<(H&31)&4294967295)},L.prototype.flip=function(H,C){var V=C*this.rowSize+(H>>5);this.bits[V]^=1<<(H&31)&4294967295},L.prototype.xor=function(H){if(this.width!==H.getWidth()||this.height!==H.getHeight()||this.rowSize!==H.getRowSize())throw new B("input matrix dimensions do not match");for(var C=new k1((this.width>>5)+1),V=this.rowSize,r=this.bits,e=0,M=this.height;e<M;e++)for(var t=e*V,i=H.getRow(e,C).getBitArray(),o=0;o<V;o++)r[t+o]^=i[o]},L.prototype.clear=function(){this.bits.fill(0)},L.prototype.setRegion=function(H,C,V,r){if(C<0||H<0)throw new B("Left and top must be nonnegative");if(r<1||V<1)throw new B("Height and width must be at least 1");var e=H+V,M=C+r;if(M>this.height||e>this.width)throw new B("The region must fit inside the matrix");for(var t=this.rowSize,i=this.bits,o=C;o<M;o++)for(var n=o*t,a=H;a<e;a++)i[n+(a>>5)]|=1<<(a&31)&4294967295},L.prototype.getRow=function(H,C){C==null||C.getSize()<this.width?C=new k1(this.width):C.clear();for(var V=this.rowSize,r=this.bits,e=H*V,M=0;M<V;M++)C.setBulk(M*32,r[e+M]);return C},L.prototype.setRow=function(H,C){j.arraycopy(C.getBitArray(),0,this.bits,H*this.rowSize,this.rowSize)},L.prototype.rotate180=function(){for(var H=this.getWidth(),C=this.getHeight(),V=new k1(H),r=new k1(H),e=0,M=Math.floor((C+1)/2);e<M;e++)V=this.getRow(e,V),r=this.getRow(C-1-e,r),V.reverse(),r.reverse(),this.setRow(e,r),this.setRow(C-1-e,V)},L.prototype.getEnclosingRectangle=function(){for(var H=this.width,C=this.height,V=this.rowSize,r=this.bits,e=H,M=C,t=-1,i=-1,o=0;o<C;o++)for(var n=0;n<V;n++){var a=r[o*V+n];if(a!==0){if(o<M&&(M=o),o>i&&(i=o),n*32<e){for(var A=0;(a<<31-A&4294967295)===0;)A++;n*32+A<e&&(e=n*32+A)}if(n*32+31>t){for(var A=31;!(a>>>A);)A--;n*32+A>t&&(t=n*32+A)}}}return t<e||i<M?null:Int32Array.from([e,M,t-e+1,i-M+1])},L.prototype.getTopLeftOnBit=function(){for(var H=this.rowSize,C=this.bits,V=0;V<C.length&&C[V]===0;)V++;if(V===C.length)return null;for(var r=V/H,e=V%H*32,M=C[V],t=0;(M<<31-t&4294967295)===0;)t++;return e+=t,Int32Array.from([e,r])},L.prototype.getBottomRightOnBit=function(){for(var H=this.rowSize,C=this.bits,V=C.length-1;V>=0&&C[V]===0;)V--;if(V<0)return null;for(var r=Math.floor(V/H),e=Math.floor(V%H)*32,M=C[V],t=31;!(M>>>t);)t--;return e+=t,Int32Array.from([e,r])},L.prototype.getWidth=function(){return this.width},L.prototype.getHeight=function(){return this.height},L.prototype.getRowSize=function(){return this.rowSize},L.prototype.equals=function(H){if(!(H instanceof L))return!1;var C=H;return this.width===C.width&&this.height===C.height&&this.rowSize===C.rowSize&&t2.equals(this.bits,C.bits)},L.prototype.hashCode=function(){var H=this.width;return H=31*H+this.width,H=31*H+this.height,H=31*H+this.rowSize,H=31*H+t2.hashCode(this.bits),H},L.prototype.toString=function(H,C,V){return H===void 0&&(H="X "),C===void 0&&(C="  "),V===void 0&&(V=`
`),this.buildToString(H,C,V)},L.prototype.buildToString=function(H,C,V){for(var r=new Q1,e=0,M=this.height;e<M;e++){for(var t=0,i=this.width;t<i;t++)r.append(this.get(t,e)?H:C);r.append(V)}return r.toString()},L.prototype.clone=function(){return new L(this.width,this.height,this.rowSize,this.bits.slice())},L})(),M5=h9;var f9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),g9=(function(L){f9(H,L);function H(){return L!==null&&L.apply(this,arguments)||this}return H.getNotFoundInstance=function(){return new H},H.kind="NotFoundException",H})(H1),g=g9;var O9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),k9=(function(L){O9(H,L);function H(C){var V=L.call(this,C)||this;return V.luminances=H.EMPTY,V.buckets=new Int32Array(H.LUMINANCE_BUCKETS),V}return H.prototype.getBlackRow=function(C,V){var r=this.getLuminanceSource(),e=r.getWidth();V==null||V.getSize()<e?V=new k1(e):V.clear(),this.initArrays(e);for(var M=r.getRow(C,this.luminances),t=this.buckets,i=0;i<e;i++)t[(M[i]&255)>>H.LUMINANCE_SHIFT]++;var o=H.estimateBlackPoint(t);if(e<3)for(var i=0;i<e;i++)(M[i]&255)<o&&V.set(i);else for(var n=M[0]&255,a=M[1]&255,i=1;i<e-1;i++){var A=M[i+1]&255;(a*4-n-A)/2<o&&V.set(i),n=a,a=A}return V},H.prototype.getBlackMatrix=function(){var C=this.getLuminanceSource(),V=C.getWidth(),r=C.getHeight(),e=new M5(V,r);this.initArrays(V);for(var M=this.buckets,t=1;t<5;t++)for(var i=Math.floor(r*t/5),o=C.getRow(i,this.luminances),n=Math.floor(V*4/5),a=Math.floor(V/5);a<n;a++){var A=o[a]&255;M[A>>H.LUMINANCE_SHIFT]++}for(var d=H.estimateBlackPoint(M),m=C.getMatrix(),t=0;t<r;t++)for(var s=t*V,a=0;a<V;a++){var A=m[s+a]&255;A<d&&e.set(a,t)}return e},H.prototype.createBinarizer=function(C){return new H(C)},H.prototype.initArrays=function(C){this.luminances.length<C&&(this.luminances=new Uint8ClampedArray(C)),this.buckets.fill(0)},H.estimateBlackPoint=function(C){for(var V=C.length,r=0,e=0,M=0,t=0;t<V;t++)C[t]>M&&(e=t,M=C[t]),C[t]>r&&(r=C[t]);for(var i=0,o=0,t=0;t<V;t++){var n=t-e,a=C[t]*n*n;a>o&&(i=t,o=a)}if(e>i){var A=e;e=i,i=A}if(i-e<=V/16)throw new g;for(var d=i-1,m=-1,t=i-1;t>e;t--){var s=t-e,a=s*s*(i-t)*(r-C[t]);a>m&&(d=t,m=a)}return d<<H.LUMINANCE_SHIFT},H.LUMINANCE_BITS=5,H.LUMINANCE_SHIFT=8-H.LUMINANCE_BITS,H.LUMINANCE_BUCKETS=1<<H.LUMINANCE_BITS,H.EMPTY=Uint8ClampedArray.from([0]),H})(q0),t5=k9;var y9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),b9=(function(L){y9(H,L);function H(C){var V=L.call(this,C)||this;return V.matrix=null,V}return H.prototype.getBlackMatrix=function(){if(this.matrix!==null)return this.matrix;var C=this.getLuminanceSource(),V=C.getWidth(),r=C.getHeight();if(V>=H.MINIMUM_DIMENSION&&r>=H.MINIMUM_DIMENSION){var e=C.getMatrix(),M=V>>H.BLOCK_SIZE_POWER;(V&H.BLOCK_SIZE_MASK)!==0&&M++;var t=r>>H.BLOCK_SIZE_POWER;(r&H.BLOCK_SIZE_MASK)!==0&&t++;var i=H.calculateBlackPoints(e,M,t,V,r),o=new M5(V,r);H.calculateThresholdForBlock(e,M,t,V,r,i,o),this.matrix=o}else this.matrix=L.prototype.getBlackMatrix.call(this);return this.matrix},H.prototype.createBinarizer=function(C){return new H(C)},H.calculateThresholdForBlock=function(C,V,r,e,M,t,i){for(var o=M-H.BLOCK_SIZE,n=e-H.BLOCK_SIZE,a=0;a<r;a++){var A=a<<H.BLOCK_SIZE_POWER;A>o&&(A=o);for(var d=H.cap(a,2,r-3),m=0;m<V;m++){var s=m<<H.BLOCK_SIZE_POWER;s>n&&(s=n);for(var x=H.cap(m,2,V-3),O=0,k=-2;k<=2;k++){var S=t[d+k];O+=S[x-2]+S[x-1]+S[x]+S[x+1]+S[x+2]}var u=O/25;H.thresholdBlock(C,s,A,u,e,i)}}},H.cap=function(C,V,r){return C<V?V:C>r?r:C},H.thresholdBlock=function(C,V,r,e,M,t){for(var i=0,o=r*M+V;i<H.BLOCK_SIZE;i++,o+=M)for(var n=0;n<H.BLOCK_SIZE;n++)(C[o+n]&255)<=e&&t.set(V+n,r+i)},H.calculateBlackPoints=function(C,V,r,e,M){for(var t=M-H.BLOCK_SIZE,i=e-H.BLOCK_SIZE,o=new Array(r),n=0;n<r;n++){o[n]=new Int32Array(V);var a=n<<H.BLOCK_SIZE_POWER;a>t&&(a=t);for(var A=0;A<V;A++){var d=A<<H.BLOCK_SIZE_POWER;d>i&&(d=i);for(var m=0,s=255,x=0,O=0,k=a*e+d;O<H.BLOCK_SIZE;O++,k+=e){for(var S=0;S<H.BLOCK_SIZE;S++){var u=C[k+S]&255;m+=u,u<s&&(s=u),u>x&&(x=u)}if(x-s>H.MIN_DYNAMIC_RANGE)for(O++,k+=e;O<H.BLOCK_SIZE;O++,k+=e)for(var S=0;S<H.BLOCK_SIZE;S++)m+=C[k+S]&255}var F=m>>H.BLOCK_SIZE_POWER*2;if(x-s<=H.MIN_DYNAMIC_RANGE&&(F=s/2,n>0&&A>0)){var d1=(o[n-1][A]+2*o[n][A-1]+o[n-1][A-1])/4;s<d1&&(F=d1)}o[n][A]=F}}return o},H.BLOCK_SIZE_POWER=3,H.BLOCK_SIZE=1<<H.BLOCK_SIZE_POWER,H.BLOCK_SIZE_MASK=H.BLOCK_SIZE-1,H.MINIMUM_DIMENSION=H.BLOCK_SIZE*5,H.MIN_DYNAMIC_RANGE=24,H})(t5),Y0=b9;var N5;(function(L){L[L.AZTEC=0]="AZTEC",L[L.CODABAR=1]="CODABAR",L[L.CODE_39=2]="CODE_39",L[L.CODE_93=3]="CODE_93",L[L.CODE_128=4]="CODE_128",L[L.DATA_MATRIX=5]="DATA_MATRIX",L[L.EAN_8=6]="EAN_8",L[L.EAN_13=7]="EAN_13",L[L.ITF=8]="ITF",L[L.MAXICODE=9]="MAXICODE",L[L.PDF_417=10]="PDF_417",L[L.QR_CODE=11]="QR_CODE",L[L.RSS_14=12]="RSS_14",L[L.RSS_EXPANDED=13]="RSS_EXPANDED",L[L.UPC_A=14]="UPC_A",L[L.UPC_E=15]="UPC_E",L[L.UPC_EAN_EXTENSION=16]="UPC_EAN_EXTENSION",L[L.MICRO_QR_CODE=17]="MICRO_QR_CODE"})(N5||(N5={}));var w=N5;var w9=(function(){function L(H,C,V,r,e,M){V===void 0&&(V=C==null?0:8*C.length),M===void 0&&(M=j.currentTimeMillis()),this.text=H,this.rawBytes=C,this.numBits=V,this.resultPoints=r,this.format=e,this.timestamp=M,this.text=H,this.rawBytes=C,V==null?this.numBits=C==null?0:8*C.length:this.numBits=V,this.resultPoints=r,this.format=e,this.resultMetadata=null,M==null?this.timestamp=j.currentTimeMillis():this.timestamp=M}return L.prototype.getText=function(){return this.text},L.prototype.getRawBytes=function(){return this.rawBytes},L.prototype.getNumBits=function(){return this.numBits},L.prototype.getResultPoints=function(){return this.resultPoints},L.prototype.getBarcodeFormat=function(){return this.format},L.prototype.getResultMetadata=function(){return this.resultMetadata},L.prototype.putMetadata=function(H,C){this.resultMetadata===null&&(this.resultMetadata=new Map),this.resultMetadata.set(H,C)},L.prototype.putAllMetadata=function(H){H!==null&&(this.resultMetadata===null?this.resultMetadata=H:this.resultMetadata=new Map(H))},L.prototype.addResultPoints=function(H){var C=this.resultPoints;if(C===null)this.resultPoints=H;else if(H!==null&&H.length>0){var V=new Array(C.length+H.length);j.arraycopy(C,0,V,0,C.length),j.arraycopy(H,0,V,C.length,H.length),this.resultPoints=V}},L.prototype.getTimestamp=function(){return this.timestamp},L.prototype.toString=function(){return this.text},L})(),u1=w9;var $5;(function(L){L[L.OTHER=0]="OTHER",L[L.ORIENTATION=1]="ORIENTATION",L[L.BYTE_SEGMENTS=2]="BYTE_SEGMENTS",L[L.ERROR_CORRECTION_LEVEL=3]="ERROR_CORRECTION_LEVEL",L[L.ISSUE_NUMBER=4]="ISSUE_NUMBER",L[L.SUGGESTED_PRICE=5]="SUGGESTED_PRICE",L[L.POSSIBLE_COUNTRY=6]="POSSIBLE_COUNTRY",L[L.UPC_EAN_EXTENSION=7]="UPC_EAN_EXTENSION",L[L.PDF417_EXTRA_METADATA=8]="PDF417_EXTRA_METADATA",L[L.STRUCTURED_APPEND_SEQUENCE=9]="STRUCTURED_APPEND_SEQUENCE",L[L.STRUCTURED_APPEND_PARITY=10]="STRUCTURED_APPEND_PARITY",L[L.ERRORS_CORRECTED=11]="ERRORS_CORRECTED"})($5||($5={}));var o1=$5;var P9=(function(){function L(){}return L.round=function(H){return isNaN(H)?0:H<=Number.MIN_SAFE_INTEGER?Number.MIN_SAFE_INTEGER:H>=Number.MAX_SAFE_INTEGER?Number.MAX_SAFE_INTEGER:H+(H<0?-.5:.5)|0},L.distance=function(H,C,V,r){var e=H-V,M=C-r;return Math.sqrt(e*e+M*M)},L.sum=function(H){for(var C=0,V=0,r=H.length;V!==r;V++){var e=H[V];C+=e}return C},L})(),X0=P9;var T9=(function(){function L(){}return L.floatToIntBits=function(H){return H},L.MAX_VALUE=Number.MAX_SAFE_INTEGER,L})(),U5=T9;var B9=(function(){function L(H,C){this.x=H,this.y=C}return L.prototype.getX=function(){return this.x},L.prototype.getY=function(){return this.y},L.prototype.equals=function(H){if(H instanceof L){var C=H;return this.x===C.x&&this.y===C.y}return!1},L.prototype.hashCode=function(){return 31*U5.floatToIntBits(this.x)+U5.floatToIntBits(this.y)},L.prototype.toString=function(){return"("+this.x+","+this.y+")"},L.orderBestPatterns=function(H){var C=this.distance(H[0],H[1]),V=this.distance(H[1],H[2]),r=this.distance(H[0],H[2]),e,M,t;if(V>=C&&V>=r?(M=H[0],e=H[1],t=H[2]):r>=V&&r>=C?(M=H[1],e=H[0],t=H[2]):(M=H[2],e=H[0],t=H[1]),this.crossProductZ(e,M,t)<0){var i=e;e=t,t=i}H[0]=e,H[1]=M,H[2]=t},L.distance=function(H,C){return X0.distance(H.x,H.y,C.x,C.y)},L.crossProductZ=function(H,C,V){var r=C.x,e=C.y;return(V.x-r)*(H.y-e)-(V.y-e)*(H.x-r)},L})(),Q=B9;var E9=(function(){function L(){}return L.prototype.decode=function(H,C){try{return this.doDecode(H,C)}catch{var V=C&&C.get(G.TRY_HARDER)===!0;if(V&&H.isRotateSupported()){var r=H.rotateCounterClockwise(),e=this.doDecode(r,C),M=e.getResultMetadata(),t=270;M!==null&&M.get(o1.ORIENTATION)===!0&&(t=t+M.get(o1.ORIENTATION)%360),e.putMetadata(o1.ORIENTATION,t);var i=e.getResultPoints();if(i!==null)for(var o=r.getHeight(),n=0;n<i.length;n++)i[n]=new Q(o-i[n].getY()-1,i[n].getX());return e}else throw new g}},L.prototype.reset=function(){},L.prototype.doDecode=function(H,C){var V=H.getWidth(),r=H.getHeight(),e=new k1(V),M=C&&C.get(G.TRY_HARDER)===!0,t=Math.max(1,r>>(M?8:5)),i;M?i=r:i=25;for(var o=Math.trunc(r/2),n=0;n<i;n++){var a=Math.trunc((n+1)/2),A=(n&1)===0,d=o+t*(A?a:-a);if(d<0||d>=r)break;try{e=H.getBlackRow(d,e)}catch{continue}for(var m=function(k){if(k===1&&(e.reverse(),C&&C.get(G.NEED_RESULT_POINT_CALLBACK)===!0)){var S=new Map;C.forEach(function(d1,y1){return S.set(y1,d1)}),S.delete(G.NEED_RESULT_POINT_CALLBACK),C=S}try{var u=s.decodeRow(d,e,C);if(k===1){u.putMetadata(o1.ORIENTATION,180);var F=u.getResultPoints();F!==null&&(F[0]=new Q(V-F[0].getX()-1,F[0].getY()),F[1]=new Q(V-F[1].getX()-1,F[1].getY()))}return{value:u}}catch{}},s=this,x=0;x<2;x++){var O=m(x);if(typeof O=="object")return O.value}}throw new g},L.recordPattern=function(H,C,V){for(var r=V.length,e=0;e<r;e++)V[e]=0;var M=H.getSize();if(C>=M)throw new g;for(var t=!H.get(C),i=0,o=C;o<M;){if(H.get(o)!==t)V[i]++;else{if(++i===r)break;V[i]=1,t=!t}o++}if(!(i===r||i===r-1&&o===M))throw new g},L.recordPatternInReverse=function(H,C,V){for(var r=V.length,e=H.get(C);C>0&&r>=0;)H.get(--C)!==e&&(r--,e=!e);if(r>=0)throw new g;L.recordPattern(H,C+1,V)},L.patternMatchVariance=function(H,C,V){for(var r=H.length,e=0,M=0,t=0;t<r;t++)e+=H[t],M+=C[t];if(e<M)return Number.POSITIVE_INFINITY;var i=e/M;V*=i;for(var o=0,n=0;n<r;n++){var a=H[n],A=C[n]*i,d=a>A?a-A:A-a;if(d>V)return Number.POSITIVE_INFINITY;o+=d}return o/e},L})(),o2=E9;var R9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),F9=function(L,H){var C=typeof Symbol=="function"&&L[Symbol.iterator];if(!C)return L;var V=C.call(L),r,e=[],M;try{for(;(H===void 0||H-- >0)&&!(r=V.next()).done;)e.push(r.value)}catch(t){M={error:t}}finally{try{r&&!r.done&&(C=V.return)&&C.call(V)}finally{if(M)throw M.error}}return e},_9=function(L,H,C){if(C||arguments.length===2)for(var V=0,r=H.length,e;V<r;V++)(e||!(V in H))&&(e||(e=Array.prototype.slice.call(H,0,V)),e[V]=H[V]);return L.concat(e||Array.prototype.slice.call(H))},D9=(function(L){R9(H,L);function H(){var C=L.apply(this,_9([],F9(arguments),!1))||this;return C.decodeRowStringBuffer="",C}return H.findStartGuardPattern=function(C){for(var V=!1,r,e=0,M=Int32Array.from([0,0,0]);!V;){M=Int32Array.from([0,0,0]),r=H.findGuardPattern(C,e,!1,this.START_END_PATTERN,M);var t=r[0];e=r[1];var i=t-(e-t);i>=0&&(V=C.isRange(i,t,!1))}return r},H.checkChecksum=function(C){return H.checkStandardUPCEANChecksum(C)},H.checkStandardUPCEANChecksum=function(C){var V=C.length;if(V===0)return!1;var r=parseInt(C.charAt(V-1),10);return H.getStandardUPCEANChecksum(C.substring(0,V-1))===r},H.getStandardUPCEANChecksum=function(C){for(var V=C.length,r=0,e=V-1;e>=0;e-=2){var M=C.charAt(e).charCodeAt(0)-48;if(M<0||M>9)throw new t1;r+=M}r*=3;for(var e=V-2;e>=0;e-=2){var M=C.charAt(e).charCodeAt(0)-48;if(M<0||M>9)throw new t1;r+=M}return(1e3-r)%10},H.decodeEnd=function(C,V){return H.findGuardPattern(C,V,!1,H.START_END_PATTERN,new Int32Array(H.START_END_PATTERN.length).fill(0))},H.findGuardPatternWithoutCounters=function(C,V,r,e){return this.findGuardPattern(C,V,r,e,new Int32Array(e.length))},H.findGuardPattern=function(C,V,r,e,M){var t=C.getSize();V=r?C.getNextUnset(V):C.getNextSet(V);for(var i=0,o=V,n=e.length,a=r,A=V;A<t;A++)if(C.get(A)!==a)M[i]++;else{if(i===n-1){if(o2.patternMatchVariance(M,e,H.MAX_INDIVIDUAL_VARIANCE)<H.MAX_AVG_VARIANCE)return Int32Array.from([o,A]);o+=M[0]+M[1];for(var d=M.slice(2,M.length),m=0;m<i-1;m++)M[m]=d[m];M[i-1]=0,M[i]=0,i--}else i++;M[i]=1,a=!a}throw new g},H.decodeDigit=function(C,V,r,e){this.recordPattern(C,r,V);for(var M=this.MAX_AVG_VARIANCE,t=-1,i=e.length,o=0;o<i;o++){var n=e[o],a=o2.patternMatchVariance(V,n,H.MAX_INDIVIDUAL_VARIANCE);a<M&&(M=a,t=o)}if(t>=0)return t;throw new g},H.MAX_AVG_VARIANCE=.48,H.MAX_INDIVIDUAL_VARIANCE=.7,H.START_END_PATTERN=Int32Array.from([1,1,1]),H.MIDDLE_PATTERN=Int32Array.from([1,1,1,1,1]),H.END_PATTERN=Int32Array.from([1,1,1,1,1,1]),H.L_PATTERNS=[Int32Array.from([3,2,1,1]),Int32Array.from([2,2,2,1]),Int32Array.from([2,1,2,2]),Int32Array.from([1,4,1,1]),Int32Array.from([1,1,3,2]),Int32Array.from([1,2,3,1]),Int32Array.from([1,1,1,4]),Int32Array.from([1,3,1,2]),Int32Array.from([1,2,1,3]),Int32Array.from([3,1,1,2])],H})(o2),Z1=D9;var I9=function(L){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&L[H],V=0;if(C)return C.call(L);if(L&&typeof L.length=="number")return{next:function(){return L&&V>=L.length&&(L=void 0),{value:L&&L[V++],done:!L}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},N9=(function(){function L(){this.CHECK_DIGIT_ENCODINGS=[24,20,18,17,12,6,3,10,9,5],this.decodeMiddleCounters=Int32Array.from([0,0,0,0]),this.decodeRowStringBuffer=""}return L.prototype.decodeRow=function(H,C,V){var r=this.decodeRowStringBuffer,e=this.decodeMiddle(C,V,r),M=r.toString(),t=L.parseExtensionString(M),i=[new Q((V[0]+V[1])/2,H),new Q(e,H)],o=new u1(M,null,0,i,w.UPC_EAN_EXTENSION,new Date().getTime());return t!=null&&o.putAllMetadata(t),o},L.prototype.decodeMiddle=function(H,C,V){var r,e,M=this.decodeMiddleCounters;M[0]=0,M[1]=0,M[2]=0,M[3]=0;for(var t=H.getSize(),i=C[1],o=0,n=0;n<5&&i<t;n++){var a=Z1.decodeDigit(H,M,i,Z1.L_AND_G_PATTERNS);V+=String.fromCharCode(48+a%10);try{for(var A=(r=void 0,I9(M)),d=A.next();!d.done;d=A.next()){var m=d.value;i+=m}}catch(x){r={error:x}}finally{try{d&&!d.done&&(e=A.return)&&e.call(A)}finally{if(r)throw r.error}}a>=10&&(o|=1<<4-n),n!==4&&(i=H.getNextSet(i),i=H.getNextUnset(i))}if(V.length!==5)throw new g;var s=this.determineCheckDigit(o);if(L.extensionChecksum(V.toString())!==s)throw new g;return i},L.extensionChecksum=function(H){for(var C=H.length,V=0,r=C-2;r>=0;r-=2)V+=H.charAt(r).charCodeAt(0)-48;V*=3;for(var r=C-1;r>=0;r-=2)V+=H.charAt(r).charCodeAt(0)-48;return V*=3,V%10},L.prototype.determineCheckDigit=function(H){for(var C=0;C<10;C++)if(H===this.CHECK_DIGIT_ENCODINGS[C])return C;throw new g},L.parseExtensionString=function(H){if(H.length!==5)return null;var C=L.parseExtension5String(H);return C==null?null:new Map([[o1.SUGGESTED_PRICE,C]])},L.parseExtension5String=function(H){var C;switch(H.charAt(0)){case"0":C="\xA3";break;case"5":C="$";break;case"9":switch(H){case"90000":return null;case"99991":return"0.00";case"99990":return"Used"}C="";break;default:C="";break}var V=parseInt(H.substring(1)),r=(V/100).toString(),e=V%100,M=e<10?"0"+e:e.toString();return C+r+"."+M},L})(),J0=N9;var $9=function(L){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&L[H],V=0;if(C)return C.call(L);if(L&&typeof L.length=="number")return{next:function(){return L&&V>=L.length&&(L=void 0),{value:L&&L[V++],done:!L}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},U9=(function(){function L(){this.decodeMiddleCounters=Int32Array.from([0,0,0,0]),this.decodeRowStringBuffer=""}return L.prototype.decodeRow=function(H,C,V){var r=this.decodeRowStringBuffer,e=this.decodeMiddle(C,V,r),M=r.toString(),t=L.parseExtensionString(M),i=[new Q((V[0]+V[1])/2,H),new Q(e,H)],o=new u1(M,null,0,i,w.UPC_EAN_EXTENSION,new Date().getTime());return t!=null&&o.putAllMetadata(t),o},L.prototype.decodeMiddle=function(H,C,V){var r,e,M=this.decodeMiddleCounters;M[0]=0,M[1]=0,M[2]=0,M[3]=0;for(var t=H.getSize(),i=C[1],o=0,n=0;n<2&&i<t;n++){var a=Z1.decodeDigit(H,M,i,Z1.L_AND_G_PATTERNS);V+=String.fromCharCode(48+a%10);try{for(var A=(r=void 0,$9(M)),d=A.next();!d.done;d=A.next()){var m=d.value;i+=m}}catch(s){r={error:s}}finally{try{d&&!d.done&&(e=A.return)&&e.call(A)}finally{if(r)throw r.error}}a>=10&&(o|=1<<1-n),n!==1&&(i=H.getNextSet(i),i=H.getNextUnset(i))}if(V.length!==2)throw new g;if(parseInt(V.toString())%4!==o)throw new g;return i},L.parseExtensionString=function(H){return H.length!==2?null:new Map([[o1.ISSUE_NUMBER,parseInt(H)]])},L})(),C7=U9;var W9=(function(){function L(){}return L.decodeRow=function(H,C,V){var r=Z1.findGuardPattern(C,V,!1,this.EXTENSION_START_PATTERN,new Int32Array(this.EXTENSION_START_PATTERN.length).fill(0));try{var e=new J0;return e.decodeRow(H,C,r)}catch{var M=new C7;return M.decodeRow(H,C,r)}},L.EXTENSION_START_PATTERN=Int32Array.from([1,1,2]),L})(),H7=W9;var z9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),G9=(function(L){z9(H,L);function H(){return L!==null&&L.apply(this,arguments)||this}return H.getChecksumInstance=function(){return new H},H.kind="ChecksumException",H})(H1),V7=G9;var Q9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),q9=(function(L){Q9(H,L);function H(){var C=L.call(this)||this;C.decodeRowStringBuffer="",H.L_AND_G_PATTERNS=H.L_PATTERNS.map(function(t){return Int32Array.from(t)});for(var V=10;V<20;V++){for(var r=H.L_PATTERNS[V-10],e=new Int32Array(r.length),M=0;M<r.length;M++)e[M]=r[r.length-M-1];H.L_AND_G_PATTERNS[V]=e}return C}return H.prototype.decodeRow=function(C,V,r){var e=H.findStartGuardPattern(V),M=r==null?null:r.get(G.NEED_RESULT_POINT_CALLBACK);if(M!=null){var t=new Q((e[0]+e[1])/2,C);M.foundPossibleResultPoint(t)}var i=this.decodeMiddle(V,e,this.decodeRowStringBuffer),o=i.rowOffset,n=i.resultString;if(M!=null){var a=new Q(o,C);M.foundPossibleResultPoint(a)}var A=H.decodeEnd(V,o);if(M!=null){var d=new Q((A[0]+A[1])/2,C);M.foundPossibleResultPoint(d)}var m=A[1],s=m+(m-A[0]);if(s>=V.getSize()||!V.isRange(m,s,!1))throw new g;var x=n.toString();if(x.length<8)throw new t1;if(!H.checkChecksum(x))throw new V7;var O=(e[1]+e[0])/2,k=(A[1]+A[0])/2,S=this.getBarcodeFormat(),u=[new Q(O,C),new Q(k,C)],F=new u1(x,null,0,u,S,new Date().getTime()),d1=0;try{var y1=H7.decodeRow(C,V,A[1]);F.putMetadata(o1.UPC_EAN_EXTENSION,y1.getText()),F.putAllMetadata(y1.getResultMetadata()),F.addResultPoints(y1.getResultPoints()),d1=y1.getText().length}catch{}var J5=r==null?null:r.get(G.ALLOWED_EAN_EXTENSIONS);if(J5!=null){var C3=!1;for(var x7 in J5)if(d1.toString()===x7){C3=!0;break}if(!C3)throw new g}return S===w.EAN_13||w.UPC_A,F},H.checkChecksum=function(C){return H.checkStandardUPCEANChecksum(C)},H.checkStandardUPCEANChecksum=function(C){var V=C.length;if(V===0)return!1;var r=parseInt(C.charAt(V-1),10);return H.getStandardUPCEANChecksum(C.substring(0,V-1))===r},H.getStandardUPCEANChecksum=function(C){for(var V=C.length,r=0,e=V-1;e>=0;e-=2){var M=C.charAt(e).charCodeAt(0)-48;if(M<0||M>9)throw new t1;r+=M}r*=3;for(var e=V-2;e>=0;e-=2){var M=C.charAt(e).charCodeAt(0)-48;if(M<0||M>9)throw new t1;r+=M}return(1e3-r)%10},H.decodeEnd=function(C,V){return H.findGuardPattern(C,V,!1,H.START_END_PATTERN,new Int32Array(H.START_END_PATTERN.length).fill(0))},H})(Z1),T=q9;var j9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),L7=function(L){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&L[H],V=0;if(C)return C.call(L);if(L&&typeof L.length=="number")return{next:function(){return L&&V>=L.length&&(L=void 0),{value:L&&L[V++],done:!L}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},K9=(function(L){j9(H,L);function H(){var C=L.call(this)||this;return C.decodeMiddleCounters=Int32Array.from([0,0,0,0]),C}return H.prototype.decodeMiddle=function(C,V,r){var e,M,t,i,o=this.decodeMiddleCounters;o[0]=0,o[1]=0,o[2]=0,o[3]=0;for(var n=C.getSize(),a=V[1],A=0,d=0;d<6&&a<n;d++){var m=T.decodeDigit(C,o,a,T.L_AND_G_PATTERNS);r+=String.fromCharCode(48+m%10);try{for(var s=(e=void 0,L7(o)),x=s.next();!x.done;x=s.next()){var O=x.value;a+=O}}catch(F){e={error:F}}finally{try{x&&!x.done&&(M=s.return)&&M.call(s)}finally{if(e)throw e.error}}m>=10&&(A|=1<<5-d)}r=H.determineFirstDigit(r,A);var k=T.findGuardPattern(C,a,!0,T.MIDDLE_PATTERN,new Int32Array(T.MIDDLE_PATTERN.length).fill(0));a=k[1];for(var d=0;d<6&&a<n;d++){var m=T.decodeDigit(C,o,a,T.L_PATTERNS);r+=String.fromCharCode(48+m);try{for(var S=(t=void 0,L7(o)),u=S.next();!u.done;u=S.next()){var O=u.value;a+=O}}catch(y1){t={error:y1}}finally{try{u&&!u.done&&(i=S.return)&&i.call(S)}finally{if(t)throw t.error}}}return{rowOffset:a,resultString:r}},H.prototype.getBarcodeFormat=function(){return w.EAN_13},H.determineFirstDigit=function(C,V){for(var r=0;r<10;r++)if(V===this.FIRST_DIGIT_ENCODINGS[r])return C=String.fromCharCode(48+r)+C,C;throw new g},H.FIRST_DIGIT_ENCODINGS=[0,11,13,14,19,25,28,21,22,26],H})(T),k2=K9;var Y9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),r7=function(L){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&L[H],V=0;if(C)return C.call(L);if(L&&typeof L.length=="number")return{next:function(){return L&&V>=L.length&&(L=void 0),{value:L&&L[V++],done:!L}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},X9=(function(L){Y9(H,L);function H(){var C=L.call(this)||this;return C.decodeMiddleCounters=Int32Array.from([0,0,0,0]),C}return H.prototype.decodeMiddle=function(C,V,r){var e,M,t,i,o=this.decodeMiddleCounters;o[0]=0,o[1]=0,o[2]=0,o[3]=0;for(var n=C.getSize(),a=V[1],A=0;A<4&&a<n;A++){var d=T.decodeDigit(C,o,a,T.L_PATTERNS);r+=String.fromCharCode(48+d);try{for(var m=(e=void 0,r7(o)),s=m.next();!s.done;s=m.next()){var x=s.value;a+=x}}catch(u){e={error:u}}finally{try{s&&!s.done&&(M=m.return)&&M.call(m)}finally{if(e)throw e.error}}}var O=T.findGuardPattern(C,a,!0,T.MIDDLE_PATTERN,new Int32Array(T.MIDDLE_PATTERN.length).fill(0));a=O[1];for(var A=0;A<4&&a<n;A++){var d=T.decodeDigit(C,o,a,T.L_PATTERNS);r+=String.fromCharCode(48+d);try{for(var k=(t=void 0,r7(o)),S=k.next();!S.done;S=k.next()){var x=S.value;a+=x}}catch(d1){t={error:d1}}finally{try{S&&!S.done&&(i=k.return)&&i.call(k)}finally{if(t)throw t.error}}}return{rowOffset:a,resultString:r}},H.prototype.getBarcodeFormat=function(){return w.EAN_8},H})(T),W5=X9;var J9=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),C4=function(L,H){var C=typeof Symbol=="function"&&L[Symbol.iterator];if(!C)return L;var V=C.call(L),r,e=[],M;try{for(;(H===void 0||H-- >0)&&!(r=V.next()).done;)e.push(r.value)}catch(t){M={error:t}}finally{try{r&&!r.done&&(C=V.return)&&C.call(V)}finally{if(M)throw M.error}}return e},H4=function(L,H,C){if(C||arguments.length===2)for(var V=0,r=H.length,e;V<r;V++)(e||!(V in H))&&(e||(e=Array.prototype.slice.call(H,0,V)),e[V]=H[V]);return L.concat(e||Array.prototype.slice.call(H))},V4=(function(L){J9(H,L);function H(){var C=L.apply(this,H4([],C4(arguments),!1))||this;return C.ean13Reader=new k2,C}return H.prototype.getBarcodeFormat=function(){return w.UPC_A},H.prototype.decode=function(C,V){return this.maybeReturnResult(this.ean13Reader.decode(C))},H.prototype.decodeRow=function(C,V,r){return this.maybeReturnResult(this.ean13Reader.decodeRow(C,V,r))},H.prototype.decodeMiddle=function(C,V,r){return this.ean13Reader.decodeMiddle(C,V,r)},H.prototype.maybeReturnResult=function(C){var V=C.getText();if(V.charAt(0)==="0"){var r=new u1(V.substring(1),null,null,C.getResultPoints(),w.UPC_A);return C.getResultMetadata()!=null&&r.putAllMetadata(C.getResultMetadata()),r}else throw new g},H.prototype.reset=function(){this.ean13Reader.reset()},H})(T),z5=V4;var L4=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),r4=function(L){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&L[H],V=0;if(C)return C.call(L);if(L&&typeof L.length=="number")return{next:function(){return L&&V>=L.length&&(L=void 0),{value:L&&L[V++],done:!L}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},e4=(function(L){L4(H,L);function H(){var C=L.call(this)||this;return C.decodeMiddleCounters=new Int32Array(4),C}return H.prototype.decodeMiddle=function(C,V,r){var e,M,t=this.decodeMiddleCounters.map(function(x){return x});t[0]=0,t[1]=0,t[2]=0,t[3]=0;for(var i=C.getSize(),o=V[1],n=0,a=0;a<6&&o<i;a++){var A=H.decodeDigit(C,t,o,H.L_AND_G_PATTERNS);r+=String.fromCharCode(48+A%10);try{for(var d=(e=void 0,r4(t)),m=d.next();!m.done;m=d.next()){var s=m.value;o+=s}}catch(x){e={error:x}}finally{try{m&&!m.done&&(M=d.return)&&M.call(d)}finally{if(e)throw e.error}}A>=10&&(n|=1<<5-a)}return H.determineNumSysAndCheckDigit(new Q1(r),n),o},H.prototype.decodeEnd=function(C,V){return H.findGuardPatternWithoutCounters(C,V,!0,H.MIDDLE_END_PATTERN)},H.prototype.checkChecksum=function(C){return T.checkChecksum(H.convertUPCEtoUPCA(C))},H.determineNumSysAndCheckDigit=function(C,V){for(var r=0;r<=1;r++)for(var e=0;e<10;e++)if(V===this.NUMSYS_AND_CHECK_DIGIT_PATTERNS[r][e]){C.insert(0,"0"+r),C.append("0"+e);return}throw g.getNotFoundInstance()},H.prototype.getBarcodeFormat=function(){return w.UPC_E},H.convertUPCEtoUPCA=function(C){var V=C.slice(1,7).split("").map(function(M){return M.charCodeAt(0)}),r=new Q1;r.append(C.charAt(0));var e=V[5];switch(e){case 0:case 1:case 2:r.appendChars(V,0,2),r.append(e),r.append("0000"),r.appendChars(V,2,3);break;case 3:r.appendChars(V,0,3),r.append("00000"),r.appendChars(V,3,2);break;case 4:r.appendChars(V,0,4),r.append("00000"),r.append(V[4]);break;default:r.appendChars(V,0,5),r.append("0000"),r.append(e);break}return C.length>=8&&r.append(C.charAt(7)),r.toString()},H.MIDDLE_END_PATTERN=Int32Array.from([1,1,1,1,1,1]),H.NUMSYS_AND_CHECK_DIGIT_PATTERNS=[Int32Array.from([56,52,50,49,44,38,35,42,41,37]),Int32Array.from([7,11,13,14,19,25,28,21,22,1])],H})(T),G5=e4;var M4=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),e7=function(L){var H=typeof Symbol=="function"&&Symbol.iterator,C=H&&L[H],V=0;if(C)return C.call(L);if(L&&typeof L.length=="number")return{next:function(){return L&&V>=L.length&&(L=void 0),{value:L&&L[V++],done:!L}}};throw new TypeError(H?"Object is not iterable.":"Symbol.iterator is not defined.")},t4=(function(L){M4(H,L);function H(C){var V=L.call(this)||this,r=C==null?null:C.get(G.POSSIBLE_FORMATS),e=[];return r!=null&&(r.indexOf(w.EAN_13)>-1&&e.push(new k2),r.indexOf(w.UPC_A)>-1&&e.push(new z5),r.indexOf(w.EAN_8)>-1&&e.push(new W5),r.indexOf(w.UPC_E)>-1&&e.push(new G5)),e.length===0&&(e.push(new k2),e.push(new z5),e.push(new W5),e.push(new G5)),V.readers=e,V}return H.prototype.decodeRow=function(C,V,r){var e,M;try{for(var t=e7(this.readers),i=t.next();!i.done;i=t.next()){var o=i.value;try{var n=o.decodeRow(C,V,r),a=n.getBarcodeFormat()===w.EAN_13&&n.getText().charAt(0)==="0",A=r==null?null:r.get(G.POSSIBLE_FORMATS),d=A==null||A.includes(w.UPC_A);if(a&&d){var m=n.getRawBytes(),s=new u1(n.getText().substring(1),m,m?m.length:null,n.getResultPoints(),w.UPC_A);return s.putAllMetadata(n.getResultMetadata()),s}return n}catch{}}}catch(x){e={error:x}}finally{try{i&&!i.done&&(M=t.return)&&M.call(t)}finally{if(e)throw e.error}}throw new g},H.prototype.reset=function(){var C,V;try{for(var r=e7(this.readers),e=r.next();!e.done;e=r.next()){var M=e.value;M.reset()}}catch(t){C={error:t}}finally{try{e&&!e.done&&(V=r.return)&&V.call(r)}finally{if(C)throw C.error}}},H})(o2),M7=t4;var i4=(function(){function L(H,C){this.width=H,this.height=C}return L.prototype.getWidth=function(){return this.width},L.prototype.getHeight=function(){return this.height},L.prototype.isCropSupported=function(){return!1},L.prototype.crop=function(H,C,V,r){throw new i2("This luminance source does not support cropping.")},L.prototype.isRotateSupported=function(){return!1},L.prototype.rotateCounterClockwise=function(){throw new i2("This luminance source does not support rotation by 90 degrees.")},L.prototype.rotateCounterClockwise45=function(){throw new i2("This luminance source does not support rotation by 45 degrees.")},L.prototype.toString=function(){for(var H=new Uint8ClampedArray(this.width),C=new Q1,V=0;V<this.height;V++){for(var r=this.getRow(V,H),e=0;e<this.width;e++){var M=r[e]&255,t=void 0;M<64?t="#":M<128?t="+":M<192?t=".":t=" ",C.append(t)}C.append(`
`)}return C.toString()},L})(),i5=i4;var o4=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),a4=(function(L){o4(H,L);function H(C){var V=L.call(this,C.getWidth(),C.getHeight())||this;return V.delegate=C,V}return H.prototype.getRow=function(C,V){for(var r=this.delegate.getRow(C,V),e=this.getWidth(),M=0;M<e;M++)r[M]=255-(r[M]&255);return r},H.prototype.getMatrix=function(){for(var C=this.delegate.getMatrix(),V=this.getWidth()*this.getHeight(),r=new Uint8ClampedArray(V),e=0;e<V;e++)r[e]=255-(C[e]&255);return r},H.prototype.isCropSupported=function(){return this.delegate.isCropSupported()},H.prototype.crop=function(C,V,r,e){return new H(this.delegate.crop(C,V,r,e))},H.prototype.isRotateSupported=function(){return this.delegate.isRotateSupported()},H.prototype.invert=function(){return this.delegate},H.prototype.rotateCounterClockwise=function(){return new H(this.delegate.rotateCounterClockwise())},H.prototype.rotateCounterClockwise45=function(){return new H(this.delegate.rotateCounterClockwise45())},H})(i5),t7=a4;var A4=(function(){var L=function(H,C){return L=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(V,r){V.__proto__=r}||function(V,r){for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(V[e]=r[e])},L(H,C)};return function(H,C){if(typeof C!="function"&&C!==null)throw new TypeError("Class extends value "+String(C)+" is not a constructor or null");L(H,C);function V(){this.constructor=H}H.prototype=C===null?Object.create(C):(V.prototype=C.prototype,new V)}})(),n4=(function(L){A4(H,L);function H(C,V,r,e,M,t,i){var o=L.call(this,V,r)||this;if(o.dataWidth=e,o.dataHeight=M,o.left=t,o.top=i,C.BYTES_PER_ELEMENT===4){for(var n=V*r,a=new Uint8ClampedArray(n),A=0;A<n;A++){var d=C[A],m=d>>16&255,s=d>>7&510,x=d&255;a[A]=(m+s+x)/4&255}o.luminances=a}else o.luminances=C;if(e===void 0&&(o.dataWidth=V),M===void 0&&(o.dataHeight=r),t===void 0&&(o.left=0),i===void 0&&(o.top=0),o.left+V>o.dataWidth||o.top+r>o.dataHeight)throw new B("Crop rectangle does not fit within image data.");return o}return H.prototype.getRow=function(C,V){if(C<0||C>=this.getHeight())throw new B("Requested row is outside the image: "+C);var r=this.getWidth();(V==null||V.length<r)&&(V=new Uint8ClampedArray(r));var e=(C+this.top)*this.dataWidth+this.left;return j.arraycopy(this.luminances,e,V,0,r),V},H.prototype.getMatrix=function(){var C=this.getWidth(),V=this.getHeight();if(C===this.dataWidth&&V===this.dataHeight)return this.luminances;var r=C*V,e=new Uint8ClampedArray(r),M=this.top*this.dataWidth+this.left;if(C===this.dataWidth)return j.arraycopy(this.luminances,M,e,0,r),e;for(var t=0;t<V;t++){var i=t*C;j.arraycopy(this.luminances,M,e,i,C),M+=this.dataWidth}return e},H.prototype.isCropSupported=function(){return!0},H.prototype.crop=function(C,V,r,e){return new H(this.luminances,r,e,this.dataWidth,this.dataHeight,this.left+C,this.top+V)},H.prototype.invert=function(){return new t7(this)},H})(i5),i7=n4;var o7=new Map,d4=new Map([[G.TRY_HARDER,!0]]),p4=new M7(o7),Q5=0,a7=(L,H,C)=>{let V=new i7(L,H,C);Q5++;let r=Q5%2?new t5(V):new Y0(V);try{return p4.decode(new Q0(r),Q5%4===0?d4:o7).getText()}catch{return null}};var m4=["ean_13","ean_8","upc_a","upc_e"],q5=L=>{if(!/^\d{6,14}$/.test(L))return!1;if(![8,12,13,14].includes(L.length))return!0;let H=L.split("").map(Number),C=H.pop();return(10-H.reverse().reduce((r,e,M)=>r+e*(M%2===0?3:1),0)%10)%10===C},A7,l4=()=>{let L=window.BarcodeDetector;return L?L.getSupportedFormats().then(H=>{let C=m4.filter(r=>H.includes(r));if(!C.includes("ean_13"))return null;let V=new L({formats:C});return{detect:async r=>{let e=await V.detect(r);return e.length?e[0].rawValue:null}}}).catch(()=>null):Promise.resolve(null)},s4=()=>{let L=document.createElement("canvas"),H=L.getContext("2d",{willReadFrequently:!0});return{detect:async C=>{let V=C.videoWidth,r=C.videoHeight;if(!V||!r)return null;let e=V*.9,M=r*.5,t=Math.min(1,720/e),i=Math.round(e*t),o=Math.round(M*t);L.width=i,L.height=o,H.drawImage(C,(V-e)/2,(r-M)/2,e,M,0,0,i,o);let{data:n}=H.getImageData(0,0,i,o),a=new Uint8ClampedArray(i*o);for(let A=0,d=0;d<a.length;A+=4,d++)a[d]=n[A]*77+n[A+1]*150+n[A+2]*29>>8;return a7(a,i,o)}}},T1=class extends b{constructor(){super(...arguments);this.active=!1;this.camera="starting";this.run=0;this.onVisibility=()=>{document.hidden?this.stop():this.active&&this.start()}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibility)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisibility),this.stop()}updated(C){C.has("active")&&(this.active?this.start():this.stop())}async start(){this.stop();let C=++this.run;this.camera="starting";let V=await H5();if(typeof V=="string"){C===this.run&&(this.camera=V);return}if(C!==this.run){r2(V);return}this.stream=V,this.camera="scanning",await this.updateComplete;let e=(await V5(this.video,V))?.getCapabilities?.()??{};this.torch=e.torch?!1:void 0,A7??=l4(),this.detector=await A7??s4(),C===this.run&&this.loop(C)}stop(){this.run++,window.clearTimeout(this.timer),r2(this.stream),this.stream=void 0,this.video&&(this.video.srcObject=null)}loop(C){this.timer=window.setTimeout(async()=>{if(C!==this.run)return;let V=this.video;if(V&&V.readyState>=2&&this.detector)try{let r=await this.detector.detect(V);C===this.run&&r&&this.found(r)}catch{}else V?.paused&&V.play().catch(()=>{});C===this.run&&this.loop(C)},120)}found(C){if(!q5(C))return;let V=Date.now();if(this.last&&this.last.code===C&&V-this.last.at<3e3){this.last.at=V;return}this.last={code:C,at:V},I("success"),navigator.vibrate?.(30),w1(this,"barcode",{value:C})}async toggleTorch(){let C=this.stream?.getVideoTracks()[0];if(!C||this.torch===void 0)return;let V=!this.torch;try{await C.applyConstraints({advanced:[{torch:V}]}),this.torch=V}catch{this.torch=void 0}}renderProblem(){return L5(this.camera,"You can type the barcode instead.",()=>this.start())}render(){let C=this.camera==="scanning"||this.camera==="starting";return p`<div class="frame ${C?"live":""}">
      ${C?p`<video
              playsinline
              muted
              autoplay
              aria-hidden="true"
              @playing=${V=>V.target.classList.add("playing")}
            ></video>
            <div class="guide" aria-hidden="true"></div>
            ${this.torch!==void 0?p`<button
                  type="button"
                  class="torch"
                  aria-pressed=${this.torch?"true":"false"}
                  aria-label="Torch"
                  @click=${this.toggleTorch}
                >
                  ${Z(this.torch?G2:Q2)}
                </button>`:l}
            <p class="hint">
              ${this.camera==="starting"?"Starting the camera\u2026":"Hold the barcode inside the frame"}
            </p>`:this.renderProblem()}
    </div>`}};T1.styles=[N,$,y`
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
        /* The picture fades up from black once the camera delivers it. */
        opacity: 0;
        transition: opacity 200ms ease-out;
      }
      video.playing {
        opacity: 1;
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
      @media (prefers-reduced-motion: reduce) {
        .torch:active {
          transform: none;
        }
      }
      .problem .text {
        margin: 0 0 var(--kc-space-2);
        font-size: var(--kc-font-m);
        line-height: 1.45;
        max-width: 36ch;
        text-wrap: pretty;
      }
    `],v([P({type:Boolean})],T1.prototype,"active",2),v([c()],T1.prototype,"camera",2),v([c()],T1.prototype,"torch",2),v([K("video")],T1.prototype,"video",2);D("kc-scanner",T1);var n7=(L,H,C,V)=>{let r=Object.prototype.hasOwnProperty.call(L,"receiveMessage"),e=L.receiveMessage,M=!0,t=()=>{M&&(M=!1,r?L.receiveMessage=e:delete L.receiveMessage)};return L.receiveMessage=function(i){return M&&i.type==="command"&&(i.command==="bar_code/scan_result"?C(String(i.payload?.rawValue??"")):i.command==="bar_code/aborted"&&(t(),V(i.payload?.reason==="alternative_options"?"alternative_options":"canceled"))),e.call(L,i)},L.fireMessage({type:"bar_code/scan",payload:{title:H.title,description:H.description,...H.alternative?{alternative_option_label:H.alternative}:{}}}),{notify:i=>L.fireMessage({type:"bar_code/notify",payload:{message:i}}),close:()=>{M&&(t(),L.fireMessage({type:"bar_code/close"}))}}};var v4=(L,H)=>L.expires===H.expires?L.added_at.localeCompare(H.added_at):L.expires===null?1:H.expires===null?-1:L.expires.localeCompare(H.expires),j5=class{constructor(H){this.hass=H;this.state={status:"loading",products:new Map,packages:[]};this.listeners=new Set}setHass(H){this.hass=H}add(H){window.clearTimeout(this.releaseTimer),this.listeners.add(H),this.unsubscribe||this.start(),H(this.state)}remove(H){this.listeners.delete(H),!this.listeners.size&&(this.releaseTimer=window.setTimeout(()=>this.stop(),1e4))}retry(){this.stop(),this.set({...this.state,status:"loading",error:void 0}),this.start()}start(){this.unsubscribe=A0(this.hass,H=>{this.set({status:"ready",products:new Map(H.products.map(C=>[C.id,C])),packages:[...H.packages].sort(v4)})}),this.unsubscribe.catch(H=>{this.unsubscribe=void 0,this.set({...this.state,status:"error",error:_(H)})})}stop(){let H=this.unsubscribe;this.unsubscribe=void 0,H?.then(C=>C()).catch(()=>{})}set(H){this.state=H,this.listeners.forEach(C=>C(H))}},K5=new WeakMap,x4=L=>{let H=K5.get(L.connection);return H||(H=new j5(L),K5.set(L.connection,H)),H.setHass(L),H},V1=class{constructor(H,C){this.host=H;this.getHass=C;this.state={status:"loading",products:new Map,packages:[]};this.connected=!1;this.listener=H=>{this.state=H,this.host.requestUpdate()};H.addController(this)}hostConnected(){this.connected=!0,this.attach()}hostDisconnected(){this.connected=!1,this.store?.remove(this.listener),this.store=void 0}hostUpdate(){this.attach()}retry(){this.store?.retry()}attach(){let H=this.getHass();if(!(!this.connected||!H)){if(this.store&&K5.get(H.connection)===this.store){this.store.setHass(H);return}this.store?.remove(this.listener),this.store=x4(H),this.store.add(this.listener)}}};m1();var a1=["fridge","freezer","pantry"];var d7="kitchen-last-location",c4=()=>{let L=localStorage.getItem(d7);return L&&a1.includes(L)?L:"fridge"},W=class extends b{constructor(){super(...arguments);this.open=!1;this.visible=!1;this.swapped=!1;this.mode="add";this.view="scan";this.typed="";this.saving=!1;this.readDates=!1;this.reading=!1;this.inventory=new V1(this,()=>this.hass);this.busy=!1;this.showTypeView=()=>{this.view="type",this.focusNow("#barcode")}}start(C={}){if(this.mode=C.mode??"add",this.defaultLocation=C.location,this.result=void 0,this.error=void 0,this.hass&&c0(this.hass).then(r=>this.readDates=r),C.manual){this.startManual();return}let V=g5(this.hass);if(V)try{this.startNative(V);return}catch{}this.view="scan",this.open=!0}startNative(C){let V=this.mode==="add";this.native=n7(C,V?{title:"Scan to add",description:"Point the camera at the barcode on the package."}:{title:"Scan to use",description:"Scan a package you used up. Kitchen takes the one that expires first."},r=>{V?(this.native?.close(),this.native=void 0,this.open=!0,this.onBarcode(r)):this.useBarcode(r).then(e=>this.native?.notify(e.text))},r=>{this.native=void 0,r==="alternative_options"&&this.startManual()})}startManual(){let C=this.open;this.draft=this.newDraft(),this.view="confirm",this.open=!0,C&&this.focusNow("#name")}focusNow(C){this.performUpdate(),this.renderRoot.querySelector(C)?.focus()}newDraft(C){return{barcode:C,loading:!!C,name:"",location:this.defaultLocation??c4(),count:1,pieces:1,showPieces:!1,labels:[],choice:"none"}}disconnectedCallback(){super.disconnectedCallback(),this.native?.close(),this.native=void 0}get products(){return this.inventory.state.products}productByBarcode(C){for(let V of this.products.values())if(V.barcode===C)return V}onBarcode(C){if(this.mode==="use"){this.useBarcode(C);return}this.view="confirm",this.lookup(C)}async lookup(C){let V=this.newDraft(C);this.draft=V,this.error=void 0;try{let r=this.productByBarcode(C),e=r?{product:r,suggestion:null,source:"kitchen"}:await n0(this.hass,C);if(this.draft!==V)return;let{product:M,suggestion:t}=e,i=M??void 0;this.draft={...V,loading:!1,lookup:e,productId:i?.id,originalName:i?.name,pieces:i?.package_quantity??1,showPieces:!!(i?.package_quantity&&x1(i)),labels:O1(i?i.labels:t?.labels),name:i?.name??t?.name??"",imageUrl:i?.image_url??t?.image_url??void 0,category:i?.category??t?.category??void 0,detail:[t?.brand,t?.quantity_text].filter(Boolean).join(", ")||void 0,location:this.defaultLocation??this.usualLocation(i)??(i?void 0:t?.location)??V.location}}catch{if(this.draft!==V)return;this.draft={...V,loading:!1,lookupFailed:!0}}this.loadSuggestion()}usualLocation(C){if(!C)return;let V=this.inventory.state.packages.find(e=>e.product_id===C.id);if(V)return V.location;let r=a1.filter(e=>C.shelf_life_days[e]!==void 0);return r.length===1?r[0]:void 0}async loadSuggestion(){let C=this.draft;if(!this.hass||!C)return;let V=C.productId?{productId:C.productId}:C.category?{category:C.category}:void 0;if(V)try{let r=await d0(this.hass,V,C.location),e=this.draft;if(!e||e.productId!==C.productId||e.category!==C.category||e.location!==C.location)return;let M=e.choice!=="none"&&e.choice!=="suggested";this.draft={...e,suggestion:r,choice:M?e.choice:r.expires?"suggested":"none"}}catch{}}async useBarcode(C){if(this.busy)return{ok:!1,text:""};this.busy=!0;try{let V=this.productByBarcode(C);if(!V)return this.showResult({ok:!1,text:"This barcode isn't in Kitchen yet"});let r=this.inventory.state.packages.find(o=>o.product_id===V.id);if(!r)return this.showResult({ok:!1,text:`No ${V.name} in stock`});let e=x1(V)&&r.quantity>1?1:void 0,{event_id:M}=await W1(this.hass,r.id,e),t=e?`${V.name}: used one, ${C1(this.hass,r.quantity-1)} left`:`Used up ${V.name}`,i=this.undoAction([M]);return this.open||U({message:t,action:i}),this.showResult({ok:!0,text:t,undo:i.run})}catch{return this.showResult({ok:!1,text:"Couldn't use it. Try again."})}finally{this.busy=!1}}showResult(C){return this.result=C,C.ok||I("warning"),C}undoAction(C){return{text:"Undo",run:async()=>{try{let V=typeof C=="function"?await C():C;for(let r of V)await H2(this.hass,r);this.result?.undo&&(this.result={ok:!0,text:"Undone"})}catch(V){U({message:_(V)==="undo_conflict"?"Can't undo: it changed since":"Couldn't undo. Try again."})}}}}submitTyped(C){C.preventDefault();let V=this.typed.replace(/\s/g,"");if(V){if(this.mode==="use"){this.useBarcode(V),this.typed="";return}this.typed="",this.view="confirm",this.lookup(V)}}patch(C){this.draft={...this.draft,...C}}onName(C){let V=this.draft;if(V.barcode){this.patch({name:C});return}let r=e1(C.trim()),e=r?[...this.products.values()].find(t=>e1(t.name)===r):void 0;if(e?.id===V.productId){this.patch({name:C});return}let M=V.choice==="suggested";this.draft={...V,name:C,productId:e?.id,originalName:void 0,imageUrl:e?.image_url??void 0,category:e?.category??void 0,pieces:e?.package_quantity??1,showPieces:!!(e?.package_quantity&&x1(e)),labels:e?O1(e.labels):V.productId?[]:V.labels,location:e&&!this.defaultLocation&&this.usualLocation(e)||V.location,suggestion:void 0,choice:M?"none":V.choice},e&&this.loadSuggestion()}setLocation(C){this.draft?.location!==C&&(this.patch({location:C}),this.loadSuggestion())}expires(){let C=this.draft,V=J();switch(C.choice){case"suggested":return C.suggestion?.expires??null;case"3d":return R(l1(V,3));case"1w":return R(l1(V,7));case"1m":return R(f2(V,1));case"picked":return C.picked??null;case"photo":return C.photo?.expires??null;default:return null}}openDatePicker(){let C=this.dateInput;C&&(C.value=this.expires()??R(J()),e2(C))}onDateInputClick(C){e2(C.currentTarget)}onDatePicked(C){let V=C.target.value;V&&V!==this.expires()&&this.patch({choice:"picked",picked:V})}onProductPhoto(C){this.draft&&this.patch({ownPhoto:C})}async onPhoto(C){let V=C.target,r=V.files?.[0];if(V.value="",!(!r||!this.hass)){this.reading=!0,this.patch({photoMessage:void 0});try{let e=await u4(r),M=await f5(this.hass,e,this.draft?.name||void 0);M.expires?this.patch({choice:"photo",photo:{expires:M.expires,confidence:M.confidence}}):this.patch({photoMessage:"No date found on the photo. Pick it instead."})}catch(e){let M=_(e);M==="not_configured"&&(this.readDates=!1),this.patch({photoMessage:M==="read_failed"?"The AI couldn't read the photo. Pick the date instead.":"Couldn't read the photo. Pick the date instead."})}finally{this.reading=!1}}}async save(C){C.preventDefault();let V=this.draft;if(!V||!this.hass||this.saving)return;let r=V.name.trim();if(!r){this.error="Give it a name first.";return}this.saving=!0,this.error=void 0;try{let e=V.productId;if(!e&&!V.barcode){let d=e1(r);e=[...this.products.values()].find(m=>e1(m.name)===d)?.id}if(e){let d=this.products.get(e),m={};V.originalName&&r!==V.originalName&&(m.name=r),d&&V.labels.join()!==O1(d.labels).join()&&(m.labels=V.labels),Object.keys(m).length&&await c2(this.hass,e,m)}let{product:M,packages:t}=await p0(this.hass,{...e?{product_id:e}:{product:{name:r,...V.barcode?{barcode:V.barcode}:{},...V.imageUrl?{image_url:V.imageUrl}:{},...V.category?{category:V.category}:{},...V.labels.length?{labels:V.labels}:{}}},location:V.location,count:V.count,...V.showPieces?{quantity:V.pieces}:{},expires:this.expires()});localStorage.setItem(d7,V.location);let i=!1;if(V.ownPhoto)try{await C2(this.hass,M.id,V.ownPhoto)}catch{i=!0}I("success");let o=t.length,n=`Added ${o>1?`${o} \xD7 `:""}${M.name} to ${v1(V.location)}`+(i?". The photo didn't save; add it from the package.":""),a=this.hass,A=this.undoAction(()=>x0(a,t));V.barcode&&!g5(this.hass)?(this.result={ok:!0,text:n,undo:A.run},this.draft=void 0,this.view="scan"):(U({message:n,action:A}),this.close(),V.barcode&&this.start({mode:"add",location:this.defaultLocation}))}catch(e){this.error=_(e)==="invalid"||_(e)==="invalid_format"?"Kitchen didn't accept this. Check the name and date.":"Couldn't add it. Check the connection and try again."}finally{this.saving=!1}}close(){this.open=!1}onClosed(){this.open=!1,this.visible=!1,this.draft=void 0,this.result=void 0,this.typed=""}get heading(){return this.view==="confirm"?this.draft?.barcode?"Add food":"Add without barcode":this.view==="type"?"Type the barcode":this.mode==="use"?"Scan to use":"Scan to add"}willUpdate(C){this.visible?C.has("view")&&(this.swapped=!0):this.swapped=!1,this.open&&(this.visible=!0)}render(){return p`<kc-sheet .open=${this.open} .heading=${this.heading} @closed=${this.onClosed}>
      ${this.visible?this.view==="confirm"?this.renderConfirm():this.view==="type"?this.renderType():this.renderScan():l}
    </kc-sheet>`}renderResult(){if(!this.result)return p`<p class="result muted" role="status">
        ${this.mode==="use"?"Kitchen uses the package that expires first.":"Scan packages one after another."}
      </p>`;let C=this.result.undo;return z0(this.result,p`<p class="result enter ${this.result.ok?"":"warn"}" role="status">
      ${Z(this.result.ok?W2:N1)}
      <span class="result-text">${this.result.text}</span>
      ${C?p`<button type="button" class="btn undo" @click=${C}>Undo</button>`:l}
    </p>`)}renderScan(){return p`
      <kc-scanner
        class=${this.swapped?"enter":""}
        .active=${this.open&&this.view==="scan"}
        @barcode=${C=>this.onBarcode(C.detail.value)}
      ></kc-scanner>
      ${this.renderResult()}
      <div class="alt-actions">
        <button type="button" class="btn neutral" @click=${this.showTypeView}>
          ${Z(J3)} Type barcode
        </button>
        ${this.mode==="add"?p`<button type="button" class="btn neutral" @click=${()=>this.startManual()}>
              ${Z(t0)} No barcode
            </button>`:l}
      </div>
    `}renderType(){let C=q5(this.typed.replace(/\s/g,""));return p`<form class="type ${this.swapped?"enter":""}" @submit=${this.submitTyped}>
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
          @input=${V=>this.typed=V.target.value}
        />
      </div>
      ${this.mode==="use"?this.renderResult():l}
      <div class="row-actions">
        <button type="button" class="btn neutral" @click=${()=>this.view="scan"}>
          ${Z($1)} Use camera
        </button>
        <button type="submit" class="btn filled" ?disabled=${!C}>
          ${this.mode==="use"?"Use it":"Look up"}
        </button>
      </div>
    </form>`}renderConfirm(){let C=this.draft;if(!C)return l;let V=this.hass,r=this.expires(),e=C.lookup?.source,M=C.productId?this.inventory.state.packages.filter(d=>d.product_id===C.productId):[],t=e==="kitchen"?M.length?`${M.length} in stock`:"None in stock":e==="open_food_facts"?"From Open Food Facts":e==="upcitemdb"?"From UPCitemdb":void 0,i=J(),o=[["3d","3 days",R(l1(i,3))],["1w","1 week",R(l1(i,7))],["1m","1 month",R(f2(i,1))]],n=C.suggestion?.expires,a=C.choice==="suggested"&&C.suggestion?.basis==="learned"?"From the last time you added it":C.choice==="suggested"&&C.suggestion?.basis==="category"?"Usual for this kind of food":C.choice==="photo"&&C.photo?C.photo.confidence<.7?"Read from the photo. Check it against the package.":"Read from the photo":void 0,A={name:C.name,image_url:C.ownPhoto??C.imageUrl??null,category:C.category??null};return p`${C.barcode?p`<button
            slot="header-actions"
            type="button"
            class="btn header-btn"
            @click=${()=>{this.draft=void 0,this.view="scan"}}
          >
            ${Z($1)} Scan again
          </button>`:l}
      <form id="confirm" class=${this.swapped?"enter":""} @submit=${this.save}>
        <div class="product">
          ${C.loading?p`<div class="thumb big kc-skeleton"></div>`:M2(A,64,d=>this.onProductPhoto(d))}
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
                @input=${d=>this.onName(d.target.value)}
              />
              ${C.barcode?l:p`<datalist id="known-products">
                    ${[...this.products.values()].map(d=>p`<option value=${d.name}></option>`)}
                  </datalist>`}
            </div>
            <p class="meta">
              ${C.loading?p`<span class="skeleton-line kc-skeleton"></span>`:C.lookupFailed?p`Lookup failed. Type the name and tap the picture to add a photo.
                      <button type="button" class="link" @click=${()=>C.barcode&&this.lookup(C.barcode)}>
                        Try the lookup again
                      </button>`:C.barcode&&e==="none"?"Not found in the product databases. Type the name and tap the picture to add a photo.":[C.detail,t].filter(Boolean).join(". ")}
            </p>
          </div>
        </div>

        <fieldset>
          <legend class="label">Where</legend>
          <div class="chips" role="radiogroup" aria-label="Where">
            ${a1.map(d=>p`<button
                  type="button"
                  class="chip"
                  role="radio"
                  aria-checked=${C.location===d?"true":"false"}
                  @click=${()=>this.setLocation(d)}
                >
                  ${s1[d]}
                </button>`)}
          </div>
        </fieldset>

        <fieldset>
          <legend class="label">Packages</legend>
          <div class="stepper" role="group" aria-label="Packages">
            ${E(J1,"One less",()=>this.patch({count:Math.max(1,C.count-1)}),"",C.count<=1)}
            <output aria-live="polite">${C.count}</output>
            ${E(U1,"One more",()=>this.patch({count:Math.min(99,C.count+1)}))}
          </div>
          ${C.showPieces||C.productId&&!x1(this.products.get(C.productId))?l:p`<button type="button" class="link" @click=${()=>this.patch({showPieces:!0})}>
                Pieces per package
              </button>`}
        </fieldset>

        ${C.showPieces?p`<fieldset>
              <legend class="label">Pieces per package</legend>
              <div class="stepper" role="group" aria-label="Pieces per package">
                ${E(J1,"One piece less",()=>this.patch({pieces:Math.max(1,C.pieces-1)}),"",C.pieces<=1)}
                <output aria-live="polite">${C.pieces}</output>
                ${E(U1,"One piece more",()=>this.patch({pieces:Math.min(999,C.pieces+1)}))}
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
                  ${r1(V,n)}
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
                ${(C.choice==="picked"||C.choice==="photo")&&r?r1(V,r):"Pick date"}
              </button>
              <input
                id="date"
                type="date"
                tabindex="-1"
                aria-hidden="true"
                .value=${r??R(J())}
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
                ${r?p`<span>${X2(V,r)}</span>`:l}
                ${a?p`<span class="basis">${a}</span>`:l}
              </p>`:l}
          ${this.readDates?p`<button
                  type="button"
                  class="btn neutral photo-btn"
                  ?disabled=${this.reading}
                  @click=${()=>this.photoInput?.click()}
                >
                  ${this.reading?V2("Reading the date"):Z(U2)}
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

        <fieldset>
          <legend class="label">Labels</legend>
          ${C5(C.labels,d=>this.patch({labels:d}))}
        </fieldset>
      </form>
      <div slot="footer" class="footer">
        ${this.error?p`<p class="notice error" role="alert">${Z(N1)} ${this.error}</p>`:l}
        <button
          type="submit"
          form="confirm"
          class="btn filled big"
          ?disabled=${this.saving||C.loading||!C.name.trim()}
        >
          ${this.saving?"Adding\u2026":`Add ${C.count>1?`${C.count} `:""}to ${v1(C.location)}`}
        </button>
      </div>`}};W.styles=[N,$,y`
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
      .enter {
        animation: kc-appear var(--kc-duration-fast) ease-out;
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
      .skeleton-line {
        display: inline-block;
        background: var(--kc-fill);
        width: 60%;
        height: 12px;
        border-radius: var(--kc-radius-s);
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
    `],v([P({attribute:!1})],W.prototype,"hass",2),v([c()],W.prototype,"open",2),v([c()],W.prototype,"visible",2),v([c()],W.prototype,"mode",2),v([c()],W.prototype,"view",2),v([c()],W.prototype,"draft",2),v([c()],W.prototype,"typed",2),v([c()],W.prototype,"saving",2),v([c()],W.prototype,"error",2),v([c()],W.prototype,"result",2),v([c()],W.prototype,"readDates",2),v([c()],W.prototype,"reading",2),v([K("#date")],W.prototype,"dateInput",2),v([K("#photo")],W.prototype,"photoInput",2);var u4=async L=>{let H=await E0(L,1600);return H.slice(H.indexOf(",")+1)};D("kitchen-add-flow",W);z();p1();X();O2();z1();var o5=(L,H,C)=>{let V=new Map;for(let r of L){let e=[r.product_id,r.location,r.expires??"",r.opened?"o":""].join("|"),M=V.get(e);M||(M={key:e,product:H.get(r.product_id),location:r.location,expires:r.expires,opened:r.opened,packages:[],quantity:0,status:y0(r.expires,C)},V.set(e,M)),M.packages.push(r),M.quantity+=r.quantity}return[...V.values()]},p7=(L,H,C)=>{let V=e1(C.trim());return L.filter(r=>(H==="all"||r.location===H)&&(!V||e1(r.product?.name??"").includes(V)||(r.product?.barcode??"").includes(V)))},m7=L=>{let H=[{id:"expired",title:"Expired",groups:[]},{id:"soon",title:"Use soon",groups:[]},{id:"later",title:"Later",groups:[]},{id:"none",title:"No date",groups:[]}],C={expired:0,today:1,soon:1,ok:2,none:3};for(let V of L)H[C[V.status]].groups.push(V);return H.filter(V=>V.groups.length)};q();m1();var L1=class extends b{constructor(){super(...arguments);this.open=!1;this.savingPhoto=!1;this.amount="";this.inventory=new V1(this,()=>this.hass);this.useUp=()=>this.act("use",C=>W1(this.hass,C.id),`Used up ${this.name()}`);this.discard=()=>this.act("discard",C=>l0(this.hass,C.id),`Threw away ${this.name()}`);this.markOpened=()=>this.act("open",C=>v0(this.hass,C.id),`Marked ${this.name()} as opened`)}show(C){this.groupKey=C.key,this.follow=void 0,this.last=C,this.error=void 0,this.amount="",this.open=!0}get group(){if(!this.groupKey)return;let{packages:C,products:V}=this.inventory.state,r=new Set(this.last?.packages.map(i=>i.id)),e=o5(C,V,this.warningDays),t=(this.follow?e.find(i=>i.packages.some(o=>o.id===this.follow)):void 0)??e.find(i=>i.key===this.groupKey)??e.find(i=>i.packages.some(o=>r.has(o.id)));return t&&(this.groupKey=t.key,this.last=t),t}editProduct(C){this.open=!1,this.dispatchEvent(new CustomEvent("kitchen-edit-product",{detail:{productId:C},bubbles:!0,composed:!0}))}async onPhoto(C){let V=this.group?.product;if(!(!V||!this.hass||this.savingPhoto)){this.savingPhoto=!0,this.error=void 0;try{await C2(this.hass,V.id,C),I("success"),U({message:`Saved the photo of ${V.name}`})}catch{this.error="Couldn't save the photo. Try again."}finally{this.savingPhoto=!1}}}async act(C,V,r){let e=this.group?.packages[0];if(!e||!this.hass||this.busy)return;this.busy=C,this.error=void 0,this.follow=e.id;let M=this.hass;try{let{event_id:t}=await V(e);I("success"),U({message:r,action:{text:"Undo",run:()=>H2(M,t).catch(i=>U({message:_(i)==="undo_conflict"?"Can't undo: it changed since":"Couldn't undo. Try again."}))}})}catch(t){I("failure"),this.error=_(t)==="not_found"?"This package is gone. Someone else may have used it.":"That didn't work. Check the connection and try again."}finally{this.busy=void 0}}name(){return this.group?.product?.name??"it"}useSome(C){let V=this.group?.product?.unit??"pcs";return this.act("some",r=>W1(this.hass,r.id,C),`Used ${C1(this.hass,C)} ${V} of ${this.name()}`)}move(C){if(this.group?.location!==C)return this.act("move",V=>s0(this.hass,V.id,C),`Moved ${this.name()} to ${v1(C)}`)}setExpiry(C){if(this.group?.expires!==C)return this.act("date",V=>K2(this.hass,V.id,{expires:C}),C?`${this.name()} now expires ${r1(this.hass,C)}`:`Removed the date from ${this.name()}`)}setQuantity(C){if(!(C<=0))return this.act("quantity",V=>K2(this.hass,V.id,{quantity:C}),`${this.name()}: ${g2(this.hass,this.group?.product,C)||"1 pcs"} left`)}openDatePicker(){let C=this.dateInput;C&&(C.value=this.group?.expires??R(J()),e2(C))}onDatePicked(C){let V=C.target.value;V&&V!==this.group?.expires&&this.setExpiry(V)}render(){let C=this.open?this.group:void 0,V=C??this.last;return p`<kc-sheet
      .open=${this.open&&!!C}
      .heading=${V?.product?.name??""}
      @closed=${()=>{this.open=!1,this.groupKey=void 0,this.last=void 0}}
    >
      <span slot="heading-end">${P1(V?.product)}</span>
      ${V?this.renderBody(V):l}
    </kc-sheet>`}renderBody(C){let V=this.hass,r=C.product,e=C.packages[0],M=C.packages.length,t=x1(r),i=J(),o=J2(V,e.added_by),n=g2(V,r,e.quantity),a=[s1[C.location],M>1?`${M} packages`:void 0,n||void 0].filter(Boolean).join(", ");return p`
      <div class="summary">
        ${M2(r,56,A=>this.onPhoto(A),this.savingPhoto)}
        <div>
          <p class="status status-${C.status}">${X2(V,C.expires)}</p>
          <p class="meta">${a}</p>
        </div>
      </div>
      ${M>1?p`<p class="hint">Actions apply to one package at a time.</p>`:l}

      <div class="main-actions">
        <button type="button" class="btn filled big" ?disabled=${!!this.busy} @click=${this.useUp}>
          ${Z(I3)} Used up
        </button>
        ${t&&e.quantity>1?p`<button
              type="button"
              class="btn tonal big"
              ?disabled=${!!this.busy}
              @click=${()=>this.useSome(1)}
            >
              ${Z(J1)} Use one
            </button>`:l}
        <button type="button" class="btn outlined big danger" ?disabled=${!!this.busy} @click=${this.discard}>
          ${Z(x2)} Thrown away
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
                placeholder=${C1(V,Math.round(e.quantity/2))}
                .value=${this.amount}
                @input=${A=>this.amount=A.target.value}
              />
            </div>
            <button type="submit" class="btn neutral" ?disabled=${!(Number(this.amount.replace(",","."))>0)}>
              Use
            </button>
          </form>`}
      ${this.error?p`<p class="notice error" role="alert">${Z(N1)} ${this.error}</p>`:l}

      <section>
        ${C.opened?p`<h3>Opened</h3>`:l}
        ${C.opened?p`<p class="value">
              ${Z(h5)}
              ${b5(V,C.opened).replace(/^./,A=>A.toUpperCase())}
            </p>`:p`<button type="button" class="btn neutral" ?disabled=${!!this.busy} @click=${this.markOpened}>
              ${Z(h5)} Mark as opened
            </button>`}
      </section>

      <section>
        <h3 id="where">Where</h3>
        <div class="chips" role="radiogroup" aria-labelledby="where">
          ${a1.map(A=>p`<button
                type="button"
                class="chip"
                role="radio"
                aria-checked=${C.location===A?"true":"false"}
                @click=${()=>this.move(A)}
              >
                ${s1[A]}
              </button>`)}
        </div>
      </section>

      <section>
        <h3 id="date-label">Change date</h3>
        <div class="chips" role="group" aria-labelledby="date-label">
          <button type="button" class="chip" @click=${()=>this.setExpiry(R(l1(i,3)))}>3 days</button>
          <button type="button" class="chip" @click=${()=>this.setExpiry(R(l1(i,7)))}>1 week</button>
          <button type="button" class="chip" @click=${()=>this.setExpiry(R(f2(i,1)))}>1 month</button>
          <span class="date-chip">
            <button type="button" class="chip" @click=${this.openDatePicker}>Pick date</button>
            <input
              id="date"
              type="date"
              tabindex="-1"
              aria-hidden="true"
              .value=${this.group?.expires??R(J())}
              @click=${A=>e2(A.currentTarget)}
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
              ${E(J1,"One less",()=>this.setQuantity(e.quantity-1),"",e.quantity<=1)}
              <output aria-live="polite">${C1(V,e.quantity)}</output>
              ${E(U1,"One more",()=>this.setQuantity(e.quantity+1))}
            </div>`:p`<p class="value">${n}</p>`}
      </section>

      ${r?p`<button type="button" class="btn neutral edit-product" @click=${()=>this.editProduct(r.id)}>
            Edit product details
          </button>`:l}

      <p class="provenance">
        Added ${o?`by ${o} `:""}${b5(V,e.added_at.slice(0,10))}${r?.barcode?p`<br />Barcode <span class="mono">${r.barcode}</span>`:l}${r?.image_origin?p`<br /><a href=${r.image_origin} target="_blank" rel="noreferrer"
                >Photo from Open Food Facts, licensed CC BY-SA 3.0</a
              >`:l}
      </p>
    `}};L1.styles=[N,$,y`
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
    `],v([P({attribute:!1})],L1.prototype,"hass",2),v([P({type:Number,attribute:!1})],L1.prototype,"warningDays",2),v([c()],L1.prototype,"open",2),v([c()],L1.prototype,"busy",2),v([c()],L1.prototype,"error",2),v([c()],L1.prototype,"savingPhoto",2),v([c()],L1.prototype,"amount",2),v([K("#date")],L1.prototype,"dateInput",2);D("kitchen-package-sheet",L1);z();p1();X();O2();z1();q();m1();var l7=[["dairy","Dairy"],["cheese","Cheese"],["meat","Meat"],["fish","Fish"],["eggs","Eggs"],["vegetables","Vegetables"],["fruit","Fruit"],["bread","Bread"],["leftovers","Leftovers"],["ready_meals","Ready meals"],["drinks","Drinks"],["frozen","Frozen food"],["sweets","Sweets"],["sauces","Sauces"],["pantry","Pantry staples"]],Z4=[["pcs","Pieces"],["g","Grams"],["kg","Kilograms"],["ml","Millilitres"],["l","Litres"]],Y5=L=>({name:L?.name??"",barcode:L?.barcode??"",category:L?.category??"",unit:L?.unit??"pcs",packageQuantity:L?.package_quantity?String(L.package_quantity):"1",labels:O1(L?.labels)}),S4={open_food_facts:"Found in Open Food Facts",upcitemdb:"Found in UPCitemdb",ai:"Read by AI",manual:"Added by hand"},h4=L=>/openfoodfacts\.org$/.test(new URL(L).hostname)?"Photo from Open Food Facts, licensed CC BY-SA 3.0":`Photo from ${new URL(L).hostname}`,A1=class extends b{constructor(){super(...arguments);this.open=!1;this.details=Y5();this.confirmDelete=!1;this.inventory=new V1(this,()=>this.hass)}show(C){let V=this.inventory.state.products.get(C);this.productId=C,this.details=Y5(V),this.confirmDelete=!1,this.error=void 0,this.open=!0}get product(){return this.productId?this.inventory.state.products.get(this.productId):void 0}changes(C){let V=this.details,r=Number(V.packageQuantity.replace(",",".")),e={};return V.name.trim()!==C.name&&(e.name=V.name.trim()),(V.barcode.trim()||null)!==C.barcode&&(e.barcode=V.barcode.trim()||null),(V.category||null)!==C.category&&(e.category=V.category||null),V.unit!==C.unit&&(e.unit=V.unit),r>0&&(r===1?null:r)!==(C.package_quantity??null)&&(e.package_quantity=r===1?null:r),V.labels.join()!==O1(C.labels).join()&&(e.labels=V.labels),e}async saveDetails(C){C.preventDefault();let V=this.product;if(!V||!this.hass||this.busy)return;if(!this.details.name.trim()){this.error="Give it a name first.";return}let r=this.changes(V);if(Object.keys(r).length){this.busy="details",this.error=void 0;try{let{product:e}=await c2(this.hass,V.id,r);this.details=Y5(e),I("success"),U({message:`Saved ${e.name}`})}catch(e){this.error=_(e)==="invalid"&&r.barcode?"Another product already has this barcode.":"Couldn't save the changes. Try again."}finally{this.busy=void 0}}}setDetail(C,V){this.details={...this.details,[C]:V.target.value}}async onPhoto(C){let V=this.product;if(!(!V||!this.hass||this.busy)){this.busy="photo",this.error=void 0;try{await C2(this.hass,V.id,C),I("success"),U({message:`Saved the photo of ${V.name}`})}catch{this.error="Couldn't save the photo. Try again."}finally{this.busy=void 0}}}async removePhoto(){let C=this.product;if(!(!C||!this.hass||this.busy)){this.busy="photo",this.error=void 0;try{await c2(this.hass,C.id,{image_url:null})}catch{this.error="Couldn't remove the photo. Try again."}finally{this.busy=void 0}}}async delete(){let C=this.product;if(!(!C||!this.hass||this.busy)){this.busy="delete",this.error=void 0;try{this.last=C,await m0(this.hass,C.id),I("success"),this.open=!1,U({message:`Deleted ${C.name}`})}catch(V){this.error=_(V)==="in_stock"?"Use up or throw away its packages first.":"Couldn't delete it. Try again."}finally{this.busy=void 0,this.confirmDelete=!1}}}render(){let C=this.open?this.product:void 0,V=C??this.last;return p`<kc-sheet
      .open=${this.open&&!!C}
      .heading=${V?.name??""}
      @closed=${()=>{this.open=!1,this.productId=void 0,this.last=void 0}}
    >
      <span slot="heading-end">${P1(V)}</span>
      ${V?this.renderBody(V):l}
    </kc-sheet>`}renderBody(C){let V=this.inventory.state.packages.filter(M=>M.product_id===C.id),r=a1.filter(M=>C.shelf_life_days[M]!==void 0),e=a1.map(M=>[M,V.filter(t=>t.location===M).length]).filter(([,M])=>M>0).map(([M,t])=>`${t} in the ${M}`);return p`
      <div class="summary">
        ${M2(C,56,M=>this.onPhoto(M),this.busy==="photo")}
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
              ${l7.map(([M,t])=>p`<option value=${M} ?selected=${this.details.category===M}>${t}</option>`)}
              ${this.details.category&&!l7.some(([M])=>M===this.details.category)?p`<option value=${this.details.category} selected>${this.details.category}</option>`:l}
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
              ${Z4.map(([M,t])=>p`<option value=${M} ?selected=${this.details.unit===M}>${t}</option>`)}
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
        <fieldset>
          <legend class="label">Labels</legend>
          ${C5(this.details.labels,M=>this.details={...this.details,labels:M})}
        </fieldset>
        <button
          type="submit"
          class="btn tonal"
          ?disabled=${!!this.busy||!Object.keys(this.changes(C)).length}
        >
          Save changes
        </button>
      </form>

      ${this.error?p`<p class="notice error" role="alert">${Z(N1)} ${this.error}</p>`:l}

      <section class="danger-zone">
        ${V.length?p`<p class="meta">To delete ${C.name}, use up or throw away what's in stock first.</p>`:this.confirmDelete?p`<p class="meta">Delete ${C.name}, its photo and its history?</p>
                <div class="confirm-row">
                  <button type="button" class="btn neutral" @click=${()=>this.confirmDelete=!1}>
                    Keep it
                  </button>
                  <button type="button" class="btn danger" ?disabled=${!!this.busy} @click=${this.delete}>
                    ${Z(x2)} Delete
                  </button>
                </div>`:p`<button type="button" class="btn outlined danger-text" @click=${()=>this.confirmDelete=!0}>
                ${Z(x2)} Delete product
              </button>`}
      </section>

      <p class="provenance">
        ${S4[C.source]??"Added by hand"}
        ${r.map(M=>p`<br />Keeps about ${C1(this.hass,C.shelf_life_days[M])} days in
              ${v1(M)}`)}
        ${C.image_origin?p`<br /><a href=${C.image_origin} target="_blank" rel="noreferrer"
                >${h4(C.image_origin)}</a
              >`:l}
      </p>
    `}};A1.styles=[N,$,y`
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
    `],v([P({attribute:!1})],A1.prototype,"hass",2),v([c()],A1.prototype,"open",2),v([c()],A1.prototype,"productId",2),v([c()],A1.prototype,"details",2),v([c()],A1.prototype,"busy",2),v([c()],A1.prototype,"confirmDelete",2),v([c()],A1.prototype,"error",2);D("kitchen-product-sheet",A1);q();E5();m1();z();p1();q();m1();var X5=50,n1=class extends b{constructor(){super(...arguments);this.narrow=!1;this.events=[];this.status="loading";this.more=!1;this.loadingMore=!1;this.users=new Map;this.inventory=new V1(this,()=>this.hass)}connectedCallback(){super.connectedCallback(),this.status="loading",this.events=[]}willUpdate(){let C=this.inventory.state.packages;if(this.hass&&C!==this.lastPackages){let V=this.lastPackages===void 0;this.lastPackages=C,window.clearTimeout(this.refreshTimer),this.refreshTimer=window.setTimeout(()=>this.load(),V?0:300)}}firstUpdated(){this.loadUsers()}async loadUsers(){if(this.hass?.user?.is_admin)try{let C=await this.hass.callWS({type:"config/auth/list"});this.users=new Map(C.map(V=>[V.id,V.name]))}catch{}}async load(){if(this.hass)try{let C=Math.max(X5,this.events.length),{events:V}=await j2(this.hass,C);this.events=V,this.more=V.length===C,this.status="ready"}catch{this.events.length||(this.status="error")}}async loadMore(){let C=this.events[this.events.length-1];if(!(!this.hass||!C||this.loadingMore)){this.loadingMore=!0;try{let{events:V}=await j2(this.hass,X5,C.id);this.events=[...this.events,...V],this.more=V.length===X5}finally{this.loadingMore=!1}}}who(C){return C.user_id?J2(this.hass,C.user_id)??this.users.get(C.user_id)??"Someone":"Automation"}describe(C,V){let r=V?.name??"Something",{before:e,after:M}=C;switch(C.type){case"added":return`Added ${r} to ${v1(M?.location??"fridge")}`;case"used":{if(M&&e){let t=e.quantity-M.quantity;return`Used ${C1(this.hass,t)} ${V?.unit??"pcs"} of ${r}`}return`Used up ${r}`}case"discarded":return`Threw away ${r}`;case"moved":return`Moved ${r} to ${v1(M?.location??"fridge")}`;case"opened":return`Opened ${r}`;case"edited":return M?.expires&&M.expires!==e?.expires?`Changed the date of ${r} to ${r1(this.hass,M.expires)}`:M&&e&&M.quantity!==e.quantity?`Changed ${r} to ${C1(this.hass,M.quantity)} ${V?.unit??"pcs"}`:`Changed ${r}`;default:return r}}dayTitle(C){let V=J();return C===R(V)?"Today":C===R(l1(V,-1))?"Yesterday":r1(this.hass,C,!0)}render(){if(this.status==="loading")return p`<div class="content center kc-loading">${V2("Loading history")}</div>`;if(this.status==="error")return p`<div class="content center">
        <p class="title">Couldn't load the history</p>
        <button type="button" class="btn neutral" @click=${()=>this.load()}>Try again</button>
      </div>`;if(!this.events.length)return p`<div class="content center">
        <p class="title">No history yet</p>
        <p class="empty-text">Everything added, used, moved or thrown away shows up here.</p>
      </div>`;let C=this.inventory.state.products,V=new Map;for(let r of this.events){let e=new Date(r.at),M=R(e);V.has(M)||V.set(M,[]),V.get(M).push(r)}return p`<div class="content">
      ${[...V].map(([r,e])=>p`<section>
          <h2>${this.dayTitle(r)}</h2>
          <ul class="card">
            ${e.map(M=>{let t=C.get(M.product_id);return p`<li class="event ${M.undone?"undone":""} type-${M.type}">
                ${G1(t,40)}
                <div class="text">
                  <span class="what">${this.describe(M,t)}</span>
                  <span class="when"
                    >${this.who(M)}, ${w0(this.hass,new Date(M.at))}${M.undone?p`, <span class="undone-label">undone</span>`:l}</span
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
    </div>`}};n1.styles=[N,$,y`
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
    `],v([P({attribute:!1})],n1.prototype,"hass",2),v([P({type:Boolean,reflect:!0})],n1.prototype,"narrow",2),v([c()],n1.prototype,"events",2),v([c()],n1.prototype,"status",2),v([c()],n1.prototype,"more",2),v([c()],n1.prototype,"loadingMore",2),v([c()],n1.prototype,"users",2);D("kitchen-history-view",n1);var v7="kitchen-panel-tab",S1=class extends b{constructor(){super();this.narrow=!1;this.tab=sessionStorage.getItem(v7)||"all";this.query="";this.inventory=new V1(this,()=>this.hass);this.openGroup=C=>this.sheet.show(C);this.quickUse=C=>T0(this.hass,C);e5(this),new r5(this,()=>this.inventory.state.status==="ready"?this.inventory.state:void 0)}connectedCallback(){super.connectedCallback(),u0(this,["ha-menu-button","ha-icon-button","ha-svg-icon","ha-spinner"])}get view(){let C=this.route?.path??"";return C.startsWith("/history")?"history":C.startsWith("/products")?"products":"inventory"}go(C){Z0(`${this.route?.prefix??"/kitchen"}${C}`)}setTab(C){this.tab=C,sessionStorage.setItem(v7,C)}get flow(){return this.renderRoot.querySelector("kitchen-add-flow")}get sheet(){return this.renderRoot.querySelector("kitchen-package-sheet")}scan(C){this.flow.start({mode:C,location:this.tab==="all"?void 0:this.tab})}addManually(){this.flow.start({manual:!0,location:this.tab==="all"?void 0:this.tab})}get productSheet(){return this.renderRoot.querySelector("kitchen-product-sheet")}disconnectedCallback(){super.disconnectedCallback(),k5(0)}updated(C){let V=this.renderRoot.querySelector(".bottom-bar");k5(V?V.offsetHeight:0),C.has("route")&&this.view!=="inventory"&&this.renderRoot.querySelector("main")?.scrollTo({top:0})}render(){let C=this.view,V=C!=="inventory",r=this.inventory.state.packages.length>0,e=!V&&this.inventory.state.status!=="error";return p`<div class="app">
      <header class="toolbar">
        <div class="bar">
          ${V?E(E3,"Back",()=>this.go("")):h0(this.hass,this.narrow)}
          <h1>${C==="history"?"History":C==="products"?"Products":"Kitchen"}</h1>
          ${e&&!this.narrow?p`<div class="bar-actions">
                ${r?p`<button type="button" class="btn outlined" @click=${()=>this.scan("use")}>
                      Scan to use
                    </button>`:l}
                <button type="button" class="btn filled" @click=${()=>this.scan("add")}>
                  ${Z($1)} Scan to add
                </button>
              </div>`:l}
          ${e?E(U1,"Add without barcode",()=>this.addManually()):l}
          ${V?l:E(r0,"Products",()=>this.go("/products"))}
          ${V?l:E(K3,"History",()=>this.go("/history"))}
        </div>
        ${V?l:this.renderTabs()}
      </header>
      <main>
        ${C==="history"?p`<kitchen-history-view .hass=${this.hass} .narrow=${this.narrow}></kitchen-history-view>`:C==="products"?this.renderProducts():this.renderInventory()}
      </main>
      ${e&&this.narrow?p`<div class="bottom-bar">
            ${r?p`<button type="button" class="btn outlined big" @click=${()=>this.scan("use")}>
                  Scan to use
                </button>`:l}
            <button type="button" class="btn filled big" @click=${()=>this.scan("add")}>
              ${Z($1)} Scan to add
            </button>
          </div>`:l}
      <kitchen-add-flow .hass=${this.hass}></kitchen-add-flow>
      <kitchen-package-sheet
        .hass=${this.hass}
        .warningDays=${2}
        @kitchen-edit-product=${M=>this.productSheet.show(M.detail.productId)}
      ></kitchen-package-sheet>
      <kitchen-product-sheet .hass=${this.hass}></kitchen-product-sheet>
    </div>`}renderTabs(){let{packages:C,status:V}=this.inventory.state,r={all:C.length,fridge:0,freezer:0,pantry:0};for(let M of C)r[M.location]++;let e=["all",...a1];return p`<nav class="tabs" role="tablist" aria-label="Location">
      ${e.map(M=>p`<button
            type="button"
            role="tab"
            class="tab"
            aria-selected=${this.tab===M?"true":"false"}
            @click=${()=>this.setTab(M)}
          >
            ${M==="all"?"All":s1[M]}
            <span class="tab-count" ?hidden-count=${V!=="ready"}
              >${V==="ready"?r[M]:"00"}</span
            >
          </button>`)}
    </nav>`}renderInventory(){let{status:C,error:V,packages:r,products:e}=this.inventory.state;if(C==="error"){let o=V==="not_loaded"||V==="unknown_command";return p`<div class="content">
        <div class="state">
          <p class="state-title">${o?"Kitchen isn't loaded":"Kitchen isn't responding"}</p>
          <p class="state-text">
            ${o?"It's reloading, or it isn't set up yet. Add it in Settings \u2192 Devices & services.":"Check the connection to Home Assistant and try again."}
          </p>
          <button type="button" class="btn neutral" @click=${()=>this.inventory.retry()}>Try again</button>
        </div>
      </div>`}if(C==="loading")return p`<div class="content kc-loading" aria-busy="true">
        <div class="search-skeleton kc-skeleton"></div>
        <div class="section">
          <div class="section-title skeleton-text kc-skeleton"></div>
          <div class="card">
            ${[0,1,2,3,4].map(()=>p`<div class="row skeleton-row kc-skeleton">
                <span class="thumb"></span><span class="lines"><span></span><span></span></span>
              </div>`)}
          </div>
        </div>
        <span class="visually-hidden">${V2()}</span>
      </div>`;let M=o5(r,e,2),t=p7(M,this.tab,this.query),i=m7(t);return p`<div class="content">
      ${r.length?this.renderSearch():l}
      ${i.length?v2(i,o=>o.id,o=>p`<section
              class="section"
              aria-labelledby="s-${o.id}"
              data-flip="section-${o.id}"
            >
              <h2 class="section-title" id="s-${o.id}">
                ${o.title} <span class="section-count">${o.groups.length}</span>
              </h2>
              <ul class="card rows" data-flip-box="section-${o.id}">
                ${v2(o.groups,n=>n.key,n=>U0(this.hass,n,{showLocation:this.tab==="all",onOpen:this.openGroup,onQuickUse:this.quickUse}))}
              </ul>
            </section>`):this.renderEmpty(r.length===0)}
    </div>`}renderProducts(){let{products:C,packages:V,status:r}=this.inventory.state;if(r!=="ready")return this.renderInventory();let e=new Map;for(let i of V)e.set(i.product_id,(e.get(i.product_id)??0)+1);let M=e1(this.query),t=[...C.values()].filter(i=>!M||e1(i.name).includes(M)||i.barcode?.includes(M)).sort((i,o)=>i.name.localeCompare(o.name,this.hass?.locale?.language));return p`<div class="content">
      ${C.size?this.renderSearch("Search products"):l}
      ${t.length?p`<ul class="card rows">
            ${t.map(i=>{let o=e.get(i.id)??0;return p`<li class="row">
                <button type="button" class="row-main" @click=${()=>this.productSheet.show(i.id)}>
                  ${G1(i)}
                  <span class="text">
                    <span class="name"><span class="name-text">${i.name}</span>${P1(i)}</span>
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
    </div>`}renderSearch(C="Search food"){return p`<form class="search" role="search" @submit=${V=>V.preventDefault()}>
      <span class="search-icon">${Z(H0)}</span>
      <input
        class="input"
        type="search"
        aria-label=${C}
        placeholder=${C}
        autocomplete="off"
        spellcheck="false"
        enterkeyhint="search"
        .value=${this.query}
        @input=${V=>this.query=V.target.value}
      />
      ${this.query?E(z2,"Clear search",V=>{this.query="",V.currentTarget.parentElement.querySelector("input").focus()},"clear"):l}
    </form>`}renderEmpty(C){if(this.query)return p`<div class="state">
        <p class="state-title">Nothing matches “${this.query}”</p>
        <button type="button" class="btn neutral" @click=${()=>this.query=""}>Clear search</button>
      </div>`;let V=this.tab==="all"?"the kitchen":`the ${this.tab}`;return p`<div class="state">
      ${Z(q2)}
      <p class="state-title">${C?"Nothing in the kitchen yet":`Nothing in ${V}`}</p>
      <p class="state-text">Scan the barcode on a package to add it.</p>
      ${this.narrow?l:p`<button type="button" class="btn filled" @click=${()=>this.scan("add")}>
            ${Z($1)} Scan to add
          </button>`}
    </div>`}};S1.styles=[N,$,W0,y`
      :host {
        display: block;
        color: var(--kc-text);
        background: var(--kc-background);
      }
      /* Pinned to the visible area, like Home Assistant's own top bar, so only
         the list scrolls: the page itself never gets taller than the screen,
         whatever padding Home Assistant puts around the panel. */
      .app {
        position: fixed;
        top: 0;
        bottom: 0;
        right: 0;
        width: var(--ha-top-app-bar-width, 100%);
        display: flex;
        flex-direction: column;
        padding-left: var(--safe-area-content-inset-left, 0px);
        padding-right: var(--safe-area-content-inset-right, 0px);
        box-sizing: border-box;
        background: var(--kc-background);
      }
      .app > .toolbar {
        padding-top: var(--kc-safe-top);
      }
      .app > .bottom-bar {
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
      @media (prefers-reduced-motion: reduce) {
        .tab::after {
          transform: none;
          opacity: 0;
          transition: opacity var(--kc-duration-fast) ease-out;
        }
        .tab[aria-selected="true"]::after {
          opacity: 1;
        }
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
    `],v([P({attribute:!1})],S1.prototype,"hass",2),v([P({type:Boolean,reflect:!0})],S1.prototype,"narrow",2),v([P({attribute:!1})],S1.prototype,"route",2),v([P({attribute:!1})],S1.prototype,"panel",2),v([c()],S1.prototype,"tab",2),v([c()],S1.prototype,"query",2);D("kitchen-panel",S1);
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
lit-html/directives/keyed.js:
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
