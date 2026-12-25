var Closet3D=(()=>{var ku=Object.defineProperty;var s_=Object.getOwnPropertyDescriptor;var a_=Object.getOwnPropertyNames;var o_=Object.prototype.hasOwnProperty;var Cm=(s,t)=>{for(var e in t)ku(s,e,{get:t[e],enumerable:!0})},l_=(s,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of a_(t))!o_.call(s,n)&&n!==e&&ku(s,n,{get:()=>t[n],enumerable:!(i=s_(t,n))||i.enumerable});return s};var h_=s=>l_(ku({},"__esModule",{value:!0}),s);var Px={};Cm(Px,{BAKE_VERSION:()=>K0,Stale:()=>la,Viewer:()=>cm,assemble:()=>$0,forget:()=>Rx,overlay:()=>Cx,supported:()=>Tx});var wt={};Cm(wt,{ACESFilmicToneMapping:()=>Cc,AddEquation:()=>Br,AddOperation:()=>op,AdditiveAnimationBlendMode:()=>mu,AdditiveBlending:()=>fc,AgXToneMapping:()=>Pc,AlphaFormat:()=>cp,AlwaysCompare:()=>xp,AlwaysDepth:()=>xc,AlwaysStencilFunc:()=>Mg,AmbientLight:()=>To,AnimationAction:()=>Uo,AnimationClip:()=>Xn,AnimationLoader:()=>Ah,AnimationMixer:()=>kh,AnimationObjectGroup:()=>zh,AnimationUtils:()=>Eh,ArcCurve:()=>qa,ArrayCamera:()=>Io,ArrowHelper:()=>hc,AttachedBindMode:()=>ah,Audio:()=>Do,AudioAnalyser:()=>Bh,AudioContext:()=>Ys,AudioListener:()=>Oh,AudioLoader:()=>Nh,AxesHelper:()=>cc,BackSide:()=>Be,BasicDepthPacking:()=>tg,BasicShadowMap:()=>Gf,BatchedMesh:()=>Ba,BezierInterpolant:()=>vo,Bone:()=>As,BooleanKeyframeTrack:()=>Qi,Box2:()=>Jh,Box3:()=>Ae,Box3Helper:()=>oc,BoxGeometry:()=>rn,BoxHelper:()=>ac,BufferAttribute:()=>te,BufferGeometry:()=>Nt,BufferGeometryLoader:()=>Ro,ByteType:()=>Lc,Cache:()=>Ni,Camera:()=>Dr,CameraHelper:()=>sc,CanvasTexture:()=>bh,CapsuleGeometry:()=>Ha,CatmullRomCurve3:()=>Er,CineonToneMapping:()=>Ac,CircleGeometry:()=>Wa,ClampToEdgeWrapping:()=>di,Clock:()=>qh,Color:()=>gt,ColorKeyframeTrack:()=>Ws,ColorManagement:()=>Wt,Compatibility:()=>Ng,CompressedArrayTexture:()=>Mh,CompressedCubeTexture:()=>Sh,CompressedTexture:()=>Tr,CompressedTextureLoader:()=>Ch,ConeGeometry:()=>Is,ConstantAlphaFactor:()=>np,ConstantColorFactor:()=>ep,Controls:()=>Zs,CubeCamera:()=>Po,CubeDepthTexture:()=>Va,CubeReflectionMapping:()=>bn,CubeRefractionMapping:()=>Yn,CubeTexture:()=>Gn,CubeTextureLoader:()=>Rh,CubeUVReflectionMapping:()=>ta,CubicBezierCurve:()=>Ls,CubicBezierCurve3:()=>Ya,CubicInterpolant:()=>go,CullFaceBack:()=>mc,CullFaceFront:()=>kd,CullFaceFrontBack:()=>kf,CullFaceNone:()=>zd,Curve:()=>si,CurvePath:()=>Ja,CustomBlending:()=>Oo,CustomToneMapping:()=>Rc,CylinderGeometry:()=>Ps,Cylindrical:()=>Yh,Data3DTexture:()=>vr,DataArrayTexture:()=>_r,DataTexture:()=>He,DataTextureLoader:()=>Ph,DataUtils:()=>ch,DecrementStencilOp:()=>cg,DecrementWrapStencilOp:()=>dg,DefaultLoadingManager:()=>wp,DepthFormat:()=>Tn,DepthStencilFormat:()=>Zn,DepthTexture:()=>nn,DetachedBindMode:()=>lp,DirectionalLight:()=>bo,DirectionalLightHelper:()=>rc,DiscreteInterpolant:()=>_o,DodecahedronGeometry:()=>Xa,DoubleSide:()=>ki,DstAlphaFactor:()=>Jd,DstColorFactor:()=>$d,DynamicCopyUsage:()=>Cg,DynamicDrawUsage:()=>Sg,DynamicReadUsage:()=>wg,EdgesGeometry:()=>ja,EllipseCurve:()=>wr,EqualCompare:()=>gp,EqualDepth:()=>Mc,EqualStencilFunc:()=>gg,EquirectangularReflectionMapping:()=>zo,EquirectangularRefractionMapping:()=>ko,Euler:()=>xi,EventDispatcher:()=>ri,ExternalTexture:()=>Rs,ExtrudeGeometry:()=>to,FileLoader:()=>yi,Float16BufferAttribute:()=>gh,Float32BufferAttribute:()=>vt,FloatType:()=>Xe,Fog:()=>La,FogExp2:()=>Ia,FramebufferTexture:()=>yh,FrontSide:()=>Fr,Frustum:()=>_n,FrustumArray:()=>Fa,GLBufferAttribute:()=>Xh,GLSL1:()=>Pg,GLSL3:()=>gu,GreaterCompare:()=>_p,GreaterDepth:()=>bc,GreaterEqualCompare:()=>Qo,GreaterEqualDepth:()=>Sc,GreaterEqualStencilFunc:()=>yg,GreaterStencilFunc:()=>vg,GridHelper:()=>ic,Group:()=>Di,HTMLTexture:()=>Th,HalfFloatType:()=>Hi,HemisphereLight:()=>yo,HemisphereLightHelper:()=>ec,IcosahedronGeometry:()=>eo,ImageBitmapLoader:()=>Dh,ImageLoader:()=>jn,ImageUtils:()=>Pa,IncrementStencilOp:()=>hg,IncrementWrapStencilOp:()=>ug,InstancedBufferAttribute:()=>gn,InstancedBufferGeometry:()=>Co,InstancedInterleavedBuffer:()=>Wh,InstancedMesh:()=>br,Int16BufferAttribute:()=>mh,Int32BufferAttribute:()=>fh,Int8BufferAttribute:()=>uh,IntType:()=>Vo,InterleavedBuffer:()=>Sr,InterleavedBufferAttribute:()=>kn,Interpolant:()=>yn,InterpolateBezier:()=>oh,InterpolateDiscrete:()=>gs,InterpolateLinear:()=>Ca,InterpolateSmooth:()=>Ta,InterpolationSamplingMode:()=>Dg,InterpolationSamplingType:()=>Lg,InvertStencilOp:()=>pg,KeepStencilOp:()=>Nn,KeyframeTrack:()=>$e,LOD:()=>Na,LatheGeometry:()=>io,Layers:()=>xr,LessCompare:()=>fp,LessDepth:()=>yc,LessEqualCompare:()=>$o,LessEqualDepth:()=>Fo,LessEqualStencilFunc:()=>_g,LessStencilFunc:()=>fg,Light:()=>zi,LightProbe:()=>Eo,Line:()=>Bi,Line3:()=>Kh,LineBasicMaterial:()=>De,LineCurve:()=>Ds,LineCurve3:()=>Za,LineDashedMaterial:()=>fo,LineLoop:()=>za,LineSegments:()=>pi,LinearFilter:()=>ae,LinearInterpolant:()=>Hs,LinearMipMapLinearFilter:()=>jf,LinearMipMapNearestFilter:()=>Xf,LinearMipmapLinearFilter:()=>Si,LinearMipmapNearestFilter:()=>Go,LinearSRGBColorSpace:()=>vs,LinearToneMapping:()=>wc,LinearTransfer:()=>xs,Loader:()=>Fe,LoaderUtils:()=>qs,LoadingManager:()=>Xs,LoopOnce:()=>Yf,LoopPingPong:()=>Jf,LoopRepeat:()=>Zf,MOUSE:()=>Mn,Material:()=>Ce,MaterialBlending:()=>Vf,MaterialLoader:()=>Ao,MathUtils:()=>_u,Matrix2:()=>Zh,Matrix3:()=>Bt,Matrix4:()=>Lt,MaxEquation:()=>Xd,Mesh:()=>Jt,MeshBasicMaterial:()=>Fi,MeshDepthMaterial:()=>Gs,MeshDistanceMaterial:()=>Vs,MeshLambertMaterial:()=>Lr,MeshMatcapMaterial:()=>mo,MeshNormalMaterial:()=>po,MeshPhongMaterial:()=>co,MeshPhysicalMaterial:()=>Ir,MeshStandardMaterial:()=>xn,MeshToonMaterial:()=>uo,MinEquation:()=>Wd,MirroredRepeatWrapping:()=>Fn,MixOperation:()=>ap,MultiplyBlending:()=>_c,MultiplyOperation:()=>sp,NearestFilter:()=>We,NearestMipMapLinearFilter:()=>Wf,NearestMipMapNearestFilter:()=>Hf,NearestMipmapLinearFilter:()=>ea,NearestMipmapNearestFilter:()=>hp,NeutralToneMapping:()=>Ic,NeverCompare:()=>mp,NeverDepth:()=>vc,NeverStencilFunc:()=>mg,NoBlending:()=>Gi,NoColorSpace:()=>Kn,NoNormalPacking:()=>rg,NoToneMapping:()=>Mi,NormalAnimationBlendMode:()=>dp,NormalBlending:()=>Ks,NormalGAPacking:()=>ag,NormalRGPacking:()=>sg,NotEqualCompare:()=>vp,NotEqualDepth:()=>Tc,NotEqualStencilFunc:()=>xg,NumberKeyframeTrack:()=>Vn,Object3D:()=>Zt,ObjectLoader:()=>Lh,ObjectSpaceNormalMap:()=>pp,OctahedronGeometry:()=>Bs,OneFactor:()=>Qs,OneMinusConstantAlphaFactor:()=>rp,OneMinusConstantColorFactor:()=>ip,OneMinusDstAlphaFactor:()=>Kd,OneMinusDstColorFactor:()=>Qd,OneMinusSrcAlphaFactor:()=>Zd,OneMinusSrcColorFactor:()=>qd,OrthographicCamera:()=>qn,PCFShadowMap:()=>Js,PCFSoftShadowMap:()=>Gd,PMREMGenerator:()=>rl,Path:()=>Ar,PerspectiveCamera:()=>Se,Plane:()=>ci,PlaneGeometry:()=>Rr,PlaneHelper:()=>lc,PointLight:()=>Nr,PointLightHelper:()=>tc,Points:()=>ka,PointsMaterial:()=>Cs,PolarGridHelper:()=>nc,PolyhedronGeometry:()=>vn,PositionalAudio:()=>Fh,PropertyBinding:()=>ie,PropertyMixer:()=>No,QuadraticBezierCurve:()=>Ns,QuadraticBezierCurve3:()=>Us,Quaternion:()=>_e,QuaternionKeyframeTrack:()=>Hn,QuaternionLinearInterpolant:()=>xo,R11_EAC_Format:()=>Xc,RED_GREEN_RGTC2_Format:()=>Ko,RED_RGTC1_Format:()=>uu,REVISION:()=>Bd,RG11_EAC_Format:()=>Jo,RGBADepthPacking:()=>eg,RGBAFormat:()=>Qe,RGBAIntegerFormat:()=>Fc,RGBA_ASTC_10x10_Format:()=>su,RGBA_ASTC_10x5_Format:()=>iu,RGBA_ASTC_10x6_Format:()=>nu,RGBA_ASTC_10x8_Format:()=>ru,RGBA_ASTC_12x10_Format:()=>au,RGBA_ASTC_12x12_Format:()=>ou,RGBA_ASTC_4x4_Format:()=>Yc,RGBA_ASTC_5x4_Format:()=>Zc,RGBA_ASTC_5x5_Format:()=>Jc,RGBA_ASTC_6x5_Format:()=>Kc,RGBA_ASTC_6x6_Format:()=>$c,RGBA_ASTC_8x5_Format:()=>Qc,RGBA_ASTC_8x6_Format:()=>tu,RGBA_ASTC_8x8_Format:()=>eu,RGBA_BPTC_Format:()=>lu,RGBA_ETC2_EAC_Format:()=>Wc,RGBA_PVRTC_2BPPV1_Format:()=>Gc,RGBA_PVRTC_4BPPV1_Format:()=>kc,RGBA_S3TC_DXT1_Format:()=>qo,RGBA_S3TC_DXT3_Format:()=>Yo,RGBA_S3TC_DXT5_Format:()=>Zo,RGBDepthPacking:()=>ig,RGBFormat:()=>up,RGBIntegerFormat:()=>qf,RGB_BPTC_SIGNED_Format:()=>hu,RGB_BPTC_UNSIGNED_Format:()=>cu,RGB_ETC1_Format:()=>Vc,RGB_ETC2_Format:()=>Hc,RGB_PVRTC_2BPPV1_Format:()=>zc,RGB_PVRTC_4BPPV1_Format:()=>Bc,RGB_S3TC_DXT1_Format:()=>jo,RGDepthPacking:()=>ng,RGFormat:()=>Jn,RGIntegerFormat:()=>Oc,RawShaderMaterial:()=>ks,Ray:()=>Oi,Raycaster:()=>jh,RectAreaLight:()=>wo,RedFormat:()=>Xo,RedIntegerFormat:()=>ia,ReinhardToneMapping:()=>Ec,RenderTarget:()=>bs,RenderTarget3D:()=>Gh,RepeatWrapping:()=>fs,ReplaceStencilOp:()=>lg,ReverseSubtractEquation:()=>Hd,RingGeometry:()=>no,SIGNED_R11_EAC_Format:()=>jc,SIGNED_RED_GREEN_RGTC2_Format:()=>pu,SIGNED_RED_RGTC1_Format:()=>du,SIGNED_RG11_EAC_Format:()=>qc,SRGBColorSpace:()=>Oe,SRGBTransfer:()=>Qt,Scene:()=>Mr,ShaderChunk:()=>Vt,ShaderLib:()=>Wi,ShaderMaterial:()=>ti,ShadowMaterial:()=>ho,Shape:()=>en,ShapeGeometry:()=>ro,ShapePath:()=>uc,ShapeUtils:()=>vi,ShortType:()=>Dc,Skeleton:()=>Oa,SkeletonHelper:()=>Qh,SkinnedMesh:()=>Ua,Source:()=>Li,Sphere:()=>be,SphereGeometry:()=>zs,Spherical:()=>Ur,SphericalHarmonics3:()=>js,SplineCurve:()=>Os,SpotLight:()=>So,SpotLightHelper:()=>$h,Sprite:()=>Da,SpriteMaterial:()=>Es,SrcAlphaFactor:()=>Yd,SrcAlphaSaturateFactor:()=>tp,SrcColorFactor:()=>jd,StaticCopyUsage:()=>Ag,StaticDrawUsage:()=>ys,StaticReadUsage:()=>Tg,StereoCamera:()=>Uh,StreamCopyUsage:()=>Rg,StreamDrawUsage:()=>bg,StreamReadUsage:()=>Eg,StringKeyframeTrack:()=>tn,SubtractEquation:()=>Vd,SubtractiveBlending:()=>gc,TOUCH:()=>Sn,TangentSpaceNormalMap:()=>fu,TetrahedronGeometry:()=>so,Texture:()=>me,TextureLoader:()=>Ih,TextureUtils:()=>dc,Timer:()=>Lo,TimestampQuery:()=>Ig,TorusGeometry:()=>ao,TorusKnotGeometry:()=>oo,Triangle:()=>Ii,TriangleFanDrawMode:()=>Qf,TriangleStripDrawMode:()=>$f,TrianglesDrawMode:()=>Kf,TubeGeometry:()=>Pr,UVMapping:()=>Bo,Uint16BufferAttribute:()=>Ts,Uint32BufferAttribute:()=>ws,Uint8BufferAttribute:()=>dh,Uint8ClampedBufferAttribute:()=>ph,Uniform:()=>Vh,UniformsGroup:()=>Hh,UniformsLib:()=>ft,UniformsUtils:()=>bp,UnsignedByteType:()=>ai,UnsignedInt101111Type:()=>Uc,UnsignedInt248Type:()=>kr,UnsignedInt5999Type:()=>Nc,UnsignedIntType:()=>Vi,UnsignedShort4444Type:()=>Ho,UnsignedShort5551Type:()=>Wo,UnsignedShortType:()=>zr,VSMShadowMap:()=>Or,Vector2:()=>rt,Vector3:()=>R,Vector4:()=>ne,VectorKeyframeTrack:()=>Wn,VideoFrameTexture:()=>xh,VideoTexture:()=>Ga,WebGL3DRenderTarget:()=>hh,WebGLArrayRenderTarget:()=>lh,WebGLCoordinateSystem:()=>Ui,WebGLCubeRenderTarget:()=>sl,WebGLRenderTarget:()=>je,WebGLRenderer:()=>qp,WebGLUtils:()=>S0,WebGPUCoordinateSystem:()=>Bn,WebXRController:()=>yr,WireframeGeometry:()=>lo,WrapAroundEnding:()=>_s,ZeroCurvatureEnding:()=>Un,ZeroFactor:()=>$s,ZeroSlopeEnding:()=>On,ZeroStencilOp:()=>og,createCanvasElement:()=>yp,error:()=>Tt,getConsoleFunction:()=>Fg,log:()=>Ss,setConsoleFunction:()=>Og,warn:()=>ut,warnOnce:()=>Ra});var Bd="184",Mn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Sn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zd=0,mc=1,kd=2,kf=3,Gf=0,Js=1,Gd=2,Or=3,Fr=0,Be=1,ki=2,Gi=0,Ks=1,fc=2,gc=3,_c=4,Oo=5,Vf=6,Br=100,Vd=101,Hd=102,Wd=103,Xd=104,$s=200,Qs=201,jd=202,qd=203,Yd=204,Zd=205,Jd=206,Kd=207,$d=208,Qd=209,tp=210,ep=211,ip=212,np=213,rp=214,vc=0,xc=1,yc=2,Fo=3,Mc=4,Sc=5,bc=6,Tc=7,sp=0,ap=1,op=2,Mi=0,wc=1,Ec=2,Ac=3,Cc=4,Rc=5,Pc=6,Ic=7,ah="attached",lp="detached",Bo=300,bn=301,Yn=302,zo=303,ko=304,ta=306,fs=1e3,di=1001,Fn=1002,We=1003,hp=1004,Hf=1004,ea=1005,Wf=1005,ae=1006,Go=1007,Xf=1007,Si=1008,jf=1008,ai=1009,Lc=1010,Dc=1011,zr=1012,Vo=1013,Vi=1014,Xe=1015,Hi=1016,Ho=1017,Wo=1018,kr=1020,Nc=35902,Uc=35899,cp=1021,up=1022,Qe=1023,Tn=1026,Zn=1027,Xo=1028,ia=1029,Jn=1030,Oc=1031,qf=1032,Fc=1033,jo=33776,qo=33777,Yo=33778,Zo=33779,Bc=35840,zc=35841,kc=35842,Gc=35843,Vc=36196,Hc=37492,Wc=37496,Xc=37488,jc=37489,Jo=37490,qc=37491,Yc=37808,Zc=37809,Jc=37810,Kc=37811,$c=37812,Qc=37813,tu=37814,eu=37815,iu=37816,nu=37817,ru=37818,su=37819,au=37820,ou=37821,lu=36492,hu=36494,cu=36495,uu=36283,du=36284,Ko=36285,pu=36286,Yf=2200,Zf=2201,Jf=2202,gs=2300,Ca=2301,Ta=2302,oh=2303,Un=2400,On=2401,_s=2402,dp=2500,mu=2501,Kf=0,$f=1,Qf=2,tg=3200,eg=3201,ig=3202,ng=3203,fu=0,pp=1,Kn="",Oe="srgb",vs="srgb-linear",xs="linear",Qt="srgb",rg="",sg="rg",ag="ga",og=0,Nn=7680,lg=7681,hg=7682,cg=7683,ug=34055,dg=34056,pg=5386,mg=512,fg=513,gg=514,_g=515,vg=516,xg=517,yg=518,Mg=519,mp=512,fp=513,gp=514,$o=515,_p=516,vp=517,Qo=518,xp=519,ys=35044,Sg=35048,bg=35040,Tg=35045,wg=35049,Eg=35041,Ag=35046,Cg=35050,Rg=35042,Pg="100",gu="300 es",Ui=2e3,Bn=2001,Ig={COMPUTE:"compute",RENDER:"render"},Lg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Dg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Ng={TEXTURE_COMPARE:"depthTextureCompare"},c_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ps(s,t){return new c_[s](t)}function Ug(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ms(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yp(){let s=Ms("canvas");return s.style.display="block",s}var Rm={},zn=null;function Og(s){zn=s}function Fg(){return zn}function Ss(...s){let t="THREE."+s.shift();zn?zn("log",t,...s):console.log(t,...s)}function Bg(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ut(...s){let t="THREE."+(s=Bg(s)).shift();if(zn)zn("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Tt(...s){let t="THREE."+(s=Bg(s)).shift();if(zn)zn("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ra(...s){let t=s.join(" ");t in Rm||(Rm[t]=!0,ut(...s))}function zg(s,t,e){return new Promise(function(i,n){setTimeout(function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}},e)})}var kg={[vc]:1,[yc]:6,[Mc]:7,[Fo]:5,[xc]:0,[bc]:2,[Tc]:4,[Sc]:3},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i!==void 0&&i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pm=1234567,fr=Math.PI/180,gr=180/Math.PI;function ui(){let s=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(ke[255&s]+ke[s>>8&255]+ke[s>>16&255]+ke[s>>24&255]+"-"+ke[255&t]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[63&e|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[255&i]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function It(s,t,e){return Math.max(t,Math.min(e,s))}function Ed(s,t){return(s%t+t)%t}function wa(s,t,e){return(1-e)*s+e*t}function Ke(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Gt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var _u={DEG2RAD:fr,RAD2DEG:gr,generateUUID:ui,clamp:It,euclideanModulo:Ed,mapLinear:function(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)},inverseLerp:function(s,t,e){return s!==t?(e-s)/(t-s):0},lerp:wa,damp:function(s,t,e,i){return wa(s,t,1-Math.exp(-e*i))},pingpong:function(s,t=1){return t-Math.abs(Ed(s,2*t)-t)},smoothstep:function(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t))*s*(3-2*s)},smootherstep:function(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t))*s*s*(s*(6*s-15)+10)},randInt:function(s,t){return s+Math.floor(Math.random()*(t-s+1))},randFloat:function(s,t){return s+Math.random()*(t-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(Pm=s);let t=Pm+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(s){return s*fr},radToDeg:function(s){return s*gr},isPowerOfTwo:function(s){return!(s&s-1)&&s!==0},ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:function(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))},setQuaternionFromProperEuler:function(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),h=a(e/2),l=r((t+i)/2),c=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),p=r((i-t)/2),f=a((i-t)/2);switch(n){case"XYX":s.set(o*c,h*u,h*d,o*l);break;case"YZY":s.set(h*d,o*c,h*u,o*l);break;case"ZXZ":s.set(h*u,h*d,o*c,o*l);break;case"XZX":s.set(o*c,h*f,h*p,o*l);break;case"YXY":s.set(h*p,o*c,h*f,o*l);break;case"ZYZ":s.set(h*f,h*p,o*c,o*l);break;default:ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:Gt,denormalize:Ke},Ap=class Ap{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(It(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ap.prototype.isVector2=!0;var rt=Ap,_e=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let h=i[n+0],l=i[n+1],c=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],f=r[a+2],m=r[a+3];if(u!==m||h!==d||l!==p||c!==f){let v=h*d+l*p+c*f+u*m;v<0&&(d=-d,p=-p,f=-f,m=-m,v=-v);let g=1-o;if(v<.9995){let _=Math.acos(v),x=Math.sin(_);g=Math.sin(g*_)/x,h=h*g+d*(o=Math.sin(o*_)/x),l=l*g+p*o,c=c*g+f*o,u=u*g+m*o}else{h=h*g+d*o,l=l*g+p*o,c=c*g+f*o,u=u*g+m*o;let _=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=_,l*=_,c*=_,u*=_}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],h=i[n+1],l=i[n+2],c=i[n+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+c*u+h*p-l*d,t[e+1]=h*f+c*d+l*u-o*p,t[e+2]=l*f+c*p+o*d-h*u,t[e+3]=c*f-o*u-h*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,l=o(i/2),c=o(n/2),u=o(r/2),d=h(i/2),p=h(n/2),f=h(r/2);switch(a){case"XYZ":this._x=d*c*u+l*p*f,this._y=l*p*u-d*c*f,this._z=l*c*f+d*p*u,this._w=l*c*u-d*p*f;break;case"YXZ":this._x=d*c*u+l*p*f,this._y=l*p*u-d*c*f,this._z=l*c*f-d*p*u,this._w=l*c*u+d*p*f;break;case"ZXY":this._x=d*c*u-l*p*f,this._y=l*p*u+d*c*f,this._z=l*c*f+d*p*u,this._w=l*c*u-d*p*f;break;case"ZYX":this._x=d*c*u-l*p*f,this._y=l*p*u+d*c*f,this._z=l*c*f-d*p*u,this._w=l*c*u+d*p*f;break;case"YZX":this._x=d*c*u+l*p*f,this._y=l*p*u+d*c*f,this._z=l*c*f-d*p*u,this._w=l*c*u-d*p*f;break;case"XZY":this._x=d*c*u-l*p*f,this._y=l*p*u-d*c*f,this._z=l*c*f+d*p*u,this._w=l*c*u+d*p*f;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],h=e[9],l=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-h)*p,this._y=(r-l)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(c-h)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(h+c)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+l)/p,this._y=(h+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(It(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,h=e._y,l=e._z,c=e._w;return this._x=i*c+a*o+n*l-r*h,this._y=n*c+a*h+r*o-i*l,this._z=r*c+a*l+i*h-n*o,this._w=a*c-i*o-n*h-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let h=1-e;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);h=Math.sin(h*l)/c,e=Math.sin(e*l)/c,this._x=this._x*h+i*e,this._y=this._y*h+n*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+n*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cp=class Cp{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Im.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Im.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,h=t.w,l=2*(a*n-o*i),c=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+h*l+a*u-o*c,this.y=i+h*c+o*l-r*u,this.z=n+h*u+r*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this.z=It(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this.z=It(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=n*h-r*o,this.y=r*a-i*h,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gu.copy(this).projectOnVector(t),this.sub(Gu)}reflect(t){return this.sub(Gu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(It(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cp.prototype.isVector3=!0;var R=Cp,Gu=new R,Im=new _e,Rp=class Rp{constructor(t,e,i,n,r,a,o,h,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,h,l)}set(t,e,i,n,r,a,o,h,l){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=r,c[5]=h,c[6]=i,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],h=i[6],l=i[1],c=i[4],u=i[7],d=i[2],p=i[5],f=i[8],m=n[0],v=n[3],g=n[6],_=n[1],x=n[4],y=n[7],S=n[2],M=n[5],w=n[8];return r[0]=a*m+o*_+h*S,r[3]=a*v+o*x+h*M,r[6]=a*g+o*y+h*w,r[1]=l*m+c*_+u*S,r[4]=l*v+c*x+u*M,r[7]=l*g+c*y+u*w,r[2]=d*m+p*_+f*S,r[5]=d*v+p*x+f*M,r[8]=d*g+p*y+f*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8];return e*a*c-e*o*l-i*r*c+i*o*h+n*r*l-n*a*h}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=c*a-o*l,d=o*h-c*r,p=l*r-a*h,f=e*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return t[0]=u*m,t[1]=(n*l-c*i)*m,t[2]=(o*i-n*a)*m,t[3]=d*m,t[4]=(c*e-n*h)*m,t[5]=(n*r-o*e)*m,t[6]=p*m,t[7]=(i*h-l*e)*m,t[8]=(a*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let h=Math.cos(r),l=Math.sin(r);return this.set(i*h,i*l,-i*(h*a+l*o)+a+t,-n*l,n*h,-n*(-l*a+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Vu.makeScale(t,e)),this}rotate(t){return this.premultiply(Vu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Rp.prototype.isMatrix3=!0;var Bt=Rp,Vu=new Bt,Lm=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dm=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u_(){let s={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(n,r,a){return this.enabled!==!1&&r!==a&&r&&a&&(this.spaces[r].transfer===Qt&&(n.r=fn(n.r),n.g=fn(n.g),n.b=fn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(n.r=ms(n.r),n.g=ms(n.g),n.b=ms(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?xs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Ra("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Ra("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[vs]:{primaries:t,whitePoint:i,transfer:xs,toXYZ:Lm,fromXYZ:Dm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:Qt,toXYZ:Lm,fromXYZ:Dm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),s}var Wt=u_();function fn(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function ms(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Yr,Pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Yr===void 0&&(Yr=Ms("canvas")),Yr.width=t.width,Yr.height=t.height;let n=Yr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Yr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ms("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=255*fn(r[a]/255);return i.putImageData(n,0,0),e}if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(255*fn(e[i]/255)):e[i]=fn(e[i]);return{data:e,width:t.width,height:t.height}}return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},d_=0,Li=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Hu(n[a].image)):r.push(Hu(n[a]))}else r=Hu(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Hu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var p_=0,Wu=new R,me=class s extends ri{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=1001,n=1001,r=1006,a=1008,o=1023,h=1009,l=s.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=ui(),this.name="",this.source=new Li(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i:ut(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Fn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Fn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};me.DEFAULT_IMAGE=null,me.DEFAULT_MAPPING=Bo,me.DEFAULT_ANISOTROPY=1;var Pp=class Pp{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,h=t.elements,l=h[0],c=h[4],u=h[8],d=h[1],p=h[5],f=h[9],m=h[2],v=h[6],g=h[10];if(Math.abs(c-d)<.01&&Math.abs(u-m)<.01&&Math.abs(f-v)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+m)<.1&&Math.abs(f+v)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(p+1)/2,S=(g+1)/2,M=(c+d)/4,w=(u+m)/4,D=(f+v)/4;return x>y&&x>S?x<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(x),n=M/i,r=w/i):y>S?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=M/n,r=D/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=w/r,n=D/r),this.set(i,n,r,e),this}let _=Math.sqrt((v-f)*(v-f)+(u-m)*(u-m)+(d-c)*(d-c));return Math.abs(_)<.001&&(_=1),this.x=(v-f)/_,this.y=(u-m)/_,this.z=(d-c)/_,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this.z=It(this.z,t.z,e.z),this.w=It(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this.z=It(this.z,t,e),this.w=It(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pp.prototype.isVector4=!0;var ne=Pp,bs=class extends ri{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ae,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let n={width:t,height:e,depth:i.depth},r=new me(n),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Li(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends bs{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},_r=class extends me{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},lh=class extends je{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new _r(null,t,e,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}},vr=class extends me{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hh=class extends je{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new vr(null,t,e,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}},pc=class pc{constructor(t,e,i,n,r,a,o,h,l,c,u,d,p,f,m,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,h,l,c,u,d,p,f,m,v)}set(t,e,i,n,r,a,o,h,l,c,u,d,p,f,m,v){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=h,g[2]=l,g[6]=c,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=m,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Zr.setFromMatrixColumn(t,0).length(),r=1/Zr.setFromMatrixColumn(t,1).length(),a=1/Zr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),h=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*c,p=a*u,f=o*c,m=o*u;e[0]=h*c,e[4]=-h*u,e[8]=l,e[1]=p+f*l,e[5]=d-m*l,e[9]=-o*h,e[2]=m-d*l,e[6]=f+p*l,e[10]=a*h}else if(t.order==="YXZ"){let d=h*c,p=h*u,f=l*c,m=l*u;e[0]=d+m*o,e[4]=f*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=p*o-f,e[6]=m+d*o,e[10]=a*h}else if(t.order==="ZXY"){let d=h*c,p=h*u,f=l*c,m=l*u;e[0]=d-m*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*c,e[9]=m-d*o,e[2]=-a*l,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let d=a*c,p=a*u,f=o*c,m=o*u;e[0]=h*c,e[4]=f*l-p,e[8]=d*l+m,e[1]=h*u,e[5]=m*l+d,e[9]=p*l-f,e[2]=-l,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let d=a*h,p=a*l,f=o*h,m=o*l;e[0]=h*c,e[4]=m-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-l*c,e[6]=p*u+f,e[10]=d-m*u}else if(t.order==="XZY"){let d=a*h,p=a*l,f=o*h,m=o*l;e[0]=h*c,e[4]=-u,e[8]=l*c,e[1]=d*u+m,e[5]=a*c,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*c,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(m_,t,f_)}lookAt(t,e,i){let n=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),An.crossVectors(i,li),An.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),An.crossVectors(i,li)),An.normalize(),_l.crossVectors(li,An),n[0]=An.x,n[4]=_l.x,n[8]=li.x,n[1]=An.y,n[5]=_l.y,n[9]=li.y,n[2]=An.z,n[6]=_l.z,n[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],h=i[8],l=i[12],c=i[1],u=i[5],d=i[9],p=i[13],f=i[2],m=i[6],v=i[10],g=i[14],_=i[3],x=i[7],y=i[11],S=i[15],M=n[0],w=n[4],D=n[8],C=n[12],I=n[1],U=n[5],O=n[9],V=n[13],k=n[2],G=n[6],q=n[10],N=n[14],H=n[3],Y=n[7],K=n[11],ht=n[15];return r[0]=a*M+o*I+h*k+l*H,r[4]=a*w+o*U+h*G+l*Y,r[8]=a*D+o*O+h*q+l*K,r[12]=a*C+o*V+h*N+l*ht,r[1]=c*M+u*I+d*k+p*H,r[5]=c*w+u*U+d*G+p*Y,r[9]=c*D+u*O+d*q+p*K,r[13]=c*C+u*V+d*N+p*ht,r[2]=f*M+m*I+v*k+g*H,r[6]=f*w+m*U+v*G+g*Y,r[10]=f*D+m*O+v*q+g*K,r[14]=f*C+m*V+v*N+g*ht,r[3]=_*M+x*I+y*k+S*H,r[7]=_*w+x*U+y*G+S*Y,r[11]=_*D+x*O+y*q+S*K,r[15]=_*C+x*V+y*N+S*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],h=t[9],l=t[13],c=t[2],u=t[6],d=t[10],p=t[14],f=t[3],m=t[7],v=t[11],g=t[15],_=h*p-l*d,x=o*p-l*u,y=o*d-h*u,S=a*p-l*c,M=a*d-h*c,w=a*u-o*c;return e*(m*_-v*x+g*y)-i*(f*_-v*S+g*M)+n*(f*x-m*S+g*w)-r*(f*y-m*M+v*w)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=t[9],d=t[10],p=t[11],f=t[12],m=t[13],v=t[14],g=t[15],_=e*o-i*a,x=e*h-n*a,y=e*l-r*a,S=i*h-n*o,M=i*l-r*o,w=n*l-r*h,D=c*m-u*f,C=c*v-d*f,I=c*g-p*f,U=u*v-d*m,O=u*g-p*m,V=d*g-p*v,k=_*V-x*O+y*U+S*I-M*C+w*D;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return t[0]=(o*V-h*O+l*U)*G,t[1]=(n*O-i*V-r*U)*G,t[2]=(m*w-v*M+g*S)*G,t[3]=(d*M-u*w-p*S)*G,t[4]=(h*I-a*V-l*C)*G,t[5]=(e*V-n*I+r*C)*G,t[6]=(v*y-f*w-g*x)*G,t[7]=(c*w-d*y+p*x)*G,t[8]=(a*O-o*I+l*D)*G,t[9]=(i*I-e*O-r*D)*G,t[10]=(f*M-m*y+g*_)*G,t[11]=(u*y-c*M-p*_)*G,t[12]=(o*C-a*U-h*D)*G,t[13]=(e*U-i*C+n*D)*G,t[14]=(m*x-f*S-v*_)*G,t[15]=(c*S-u*x+d*_)*G,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,h=t.z,l=r*a,c=r*o;return this.set(l*a+i,l*o-n*h,l*h+n*o,0,l*o+n*h,c*o+i,c*h-n*a,0,l*h-n*o,c*h+n*a,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,l=r+r,c=a+a,u=o+o,d=r*l,p=r*c,f=r*u,m=a*c,v=a*u,g=o*u,_=h*l,x=h*c,y=h*u,S=i.x,M=i.y,w=i.z;return n[0]=(1-(m+g))*S,n[1]=(p+y)*S,n[2]=(f-x)*S,n[3]=0,n[4]=(p-y)*M,n[5]=(1-(d+g))*M,n[6]=(v+_)*M,n[7]=0,n[8]=(f+x)*w,n[9]=(v-_)*w,n[10]=(1-(d+m))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinant();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Zr.set(n[0],n[1],n[2]).length(),o=Zr.set(n[4],n[5],n[6]).length(),h=Zr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ci.copy(this);let l=1/a,c=1/o,u=1/h;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=c,Ci.elements[5]*=c,Ci.elements[6]*=c,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,e.setFromRotationMatrix(Ci),i.x=a,i.y=o,i.z=h,this}makePerspective(t,e,i,n,r,a,o=2e3,h=!1){let l=this.elements,c=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),f,m;if(h)f=r/(a-r),m=a*r/(a-r);else if(o===Ui)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else{if(o!==Bn)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-r),m=-a*r/(a-r)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=2e3,h=!1){let l=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),f,m;if(h)f=1/(a-r),m=a/(a-r);else if(o===Ui)f=-2/(a-r),m=-(a+r)/(a-r);else{if(o!==Bn)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(a-r),m=-r/(a-r)}return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};pc.prototype.isMatrix4=!0;var Lt=pc,Zr=new R,Ci=new Lt,m_=new R(0,0,0),f_=new R(1,1,1),An=new R,_l=new R,li=new R,Nm=new Lt,Um=new _e,xi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],h=n[1],l=n[5],c=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-It(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(It(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Um.setFromEuler(this),this.setFromQuaternion(Um,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},g_=0,Om=new R,Jr=new _e,ln=new Lt,vl=new R,ca=new R,__=new R,v_=new _e,Fm=new R(1,0,0),Bm=new R(0,1,0),zm=new R(0,0,1),km={type:"added"},x_={type:"removed"},Kr={type:"childadded",child:null},Xu={type:"childremoved",child:null},Zt=class s extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new R,e=new xi,i=new _e,n=new R(1,1,1);e._onChange(function(){i.setFromEuler(e,!1)}),i._onChange(function(){e.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Bt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(Fm,t)}rotateY(t){return this.rotateOnAxis(Bm,t)}rotateZ(t){return this.rotateOnAxis(zm,t)}translateOnAxis(t,e){return Om.copy(t).applyQuaternion(this.quaternion),this.position.add(Om.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fm,t)}translateY(t){return this.translateOnAxis(Bm,t)}translateZ(t){return this.translateOnAxis(zm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vl.copy(t):vl.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(ca,vl,this.up):ln.lookAt(vl,ca,this.up),this.quaternion.setFromRotationMatrix(ln),n&&(ln.extractRotation(n.matrixWorld),Jr.setFromRotationMatrix(ln),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Tt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(km),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(x_),Xu.child=t,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(km),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,t,__),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,v_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),this.static!==!1&&(n.static=this.static),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];r(t.shapes,u)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(t.materials,this.material[h]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];n.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),l=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Zt.DEFAULT_UP=new R(0,1,0),Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},y_={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let m of t.hand.values()){let v=e.getJointPose(m,i),g=this._getHandJoint(l,m);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(y_)))}return o!==null&&(o.visible=n!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Di;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Gg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},xl={h:0,s:0,l:0};function ju(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+6*(t-s)*e:e<.5?t:e<2/3?s+6*(t-s)*(2/3-e):s}var gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Wt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Wt.workingColorSpace){if(t=Ed(t,1),e=It(e,0,1),i=It(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ju(a,r,t+1/3),this.g=ju(a,r,t),this.b=ju(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,n),this}setStyle(t,e=Oe){function i(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ut("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=Gg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fn(t.r),this.g=fn(t.g),this.b=fn(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Wt.workingToColorSpace(Ge.copy(this),t),65536*Math.round(It(255*Ge.r,0,255))+256*Math.round(It(255*Ge.g,0,255))+Math.round(It(255*Ge.b,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(Ge.copy(this),e);let i=Ge.r,n=Ge.g,r=Ge.b,a=Math.max(i,n,r),o=Math.min(i,n,r),h,l,c=(o+a)/2;if(o===a)h=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case i:h=(n-r)/u+(n<r?6:0);break;case n:h=(r-i)/u+2;break;case r:h=(i-n)/u+4}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Oe){Wt.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,i=Ge.g,n=Ge.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(t,e,i){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(xl);let i=wa(Cn.h,xl.h,e),n=wa(Cn.s,xl.s,e),r=wa(Cn.l,xl.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new gt;gt.NAMES=Gg;var Ia=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},La=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Mr=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ri=new R,hn=new R,qu=new R,cn=new R,$r=new R,Qr=new R,Gm=new R,Yu=new R,Zu=new R,Ju=new R,Ku=new ne,$u=new ne,Qu=new ne,Ii=class s{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ri.subVectors(t,e),n.cross(Ri);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ri.subVectors(n,e),hn.subVectors(i,e),qu.subVectors(t,e);let a=Ri.dot(Ri),o=Ri.dot(hn),h=Ri.dot(qu),l=hn.dot(hn),c=hn.dot(qu),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*h-o*c)*d,f=(a*c-o*h)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,cn)!==null&&cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(t,e,i,n,r,a,o,h){return this.getBarycoord(t,e,i,n,cn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,cn.x),h.addScaledVector(a,cn.y),h.addScaledVector(o,cn.z),h)}static getInterpolatedAttribute(t,e,i,n,r,a){return Ku.setScalar(0),$u.setScalar(0),Qu.setScalar(0),Ku.fromBufferAttribute(t,e),$u.fromBufferAttribute(t,i),Qu.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Ku,r.x),a.addScaledVector($u,r.y),a.addScaledVector(Qu,r.z),a}static isFrontFacing(t,e,i,n){return Ri.subVectors(i,e),hn.subVectors(t,e),Ri.cross(hn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),hn.subVectors(this.a,this.b),.5*Ri.cross(hn).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;$r.subVectors(n,i),Qr.subVectors(r,i),Yu.subVectors(t,i);let h=$r.dot(Yu),l=Qr.dot(Yu);if(h<=0&&l<=0)return e.copy(i);Zu.subVectors(t,n);let c=$r.dot(Zu),u=Qr.dot(Zu);if(c>=0&&u<=c)return e.copy(n);let d=h*u-c*l;if(d<=0&&h>=0&&c<=0)return a=h/(h-c),e.copy(i).addScaledVector($r,a);Ju.subVectors(t,r);let p=$r.dot(Ju),f=Qr.dot(Ju);if(f>=0&&p<=f)return e.copy(r);let m=p*l-h*f;if(m<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector(Qr,o);let v=c*f-p*u;if(v<=0&&u-c>=0&&p-f>=0)return Gm.subVectors(r,n),o=(u-c)/(u-c+(p-f)),e.copy(n).addScaledVector(Gm,o);let g=1/(v+m+d);return a=m*g,o=d*g,e.copy(i).addScaledVector($r,a).addScaledVector(Qr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ae=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yl.copy(i.boundingBox)),yl.applyMatrix4(t.matrixWorld),this.union(yl)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ua),Ml.subVectors(this.max,ua),ts.subVectors(t.a,ua),es.subVectors(t.b,ua),is.subVectors(t.c,ua),Rn.subVectors(es,ts),Pn.subVectors(is,es),ir.subVectors(ts,is);let e=[0,-Rn.z,Rn.y,0,-Pn.z,Pn.y,0,-ir.z,ir.y,Rn.z,0,-Rn.x,Pn.z,0,-Pn.x,ir.z,0,-ir.x,-Rn.y,Rn.x,0,-Pn.y,Pn.x,0,-ir.y,ir.x,0];return!!td(e,ts,es,is,Ml)&&(e=[1,0,0,0,1,0,0,0,1],!!td(e,ts,es,is,Ml)&&(Sl.crossVectors(Rn,Pn),e=[Sl.x,Sl.y,Sl.z],td(e,ts,es,is,Ml)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Pi).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(un)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},un=[new R,new R,new R,new R,new R,new R,new R,new R],Pi=new R,yl=new Ae,ts=new R,es=new R,is=new R,Rn=new R,Pn=new R,ir=new R,ua=new R,Ml=new R,Sl=new R,nr=new R;function td(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){nr.fromArray(s,r);let o=n.x*Math.abs(nr.x)+n.y*Math.abs(nr.y)+n.z*Math.abs(nr.z),h=t.dot(nr),l=e.dot(nr),c=i.dot(nr);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var mn=M_();function M_(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let h=0;h<256;++h){let l=h-127;l<-27?(i[h]=0,i[256|h]=32768,n[h]=24,n[256|h]=24):l<-14?(i[h]=1024>>-l-14,i[256|h]=1024>>-l-14|32768,n[h]=-l-1,n[256|h]=-l-1):l<=15?(i[h]=l+15<<10,i[256|h]=l+15<<10|32768,n[h]=13,n[256|h]=13):l<128?(i[h]=31744,i[256|h]=64512,n[h]=24,n[256|h]=24):(i[h]=31744,i[256|h]=64512,n[h]=13,n[256|h]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let h=1;h<1024;++h){let l=h<<13,c=0;for(;!(8388608&l);)l<<=1,c-=8388608;l&=-8388609,c+=947912704,r[h]=l|c}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)a[h]=h<<23;a[31]=1199570944,a[32]=2147483648;for(let h=33;h<63;++h)a[h]=2147483648+(h-32<<23);a[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(o[h]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function ni(s){Math.abs(s)>65504&&ut("DataUtils.toHalfFloat(): Value out of range."),s=It(s,-65504,65504),mn.floatView[0]=s;let t=mn.uint32View[0],e=t>>23&511;return mn.baseTable[e]+((8388607&t)>>mn.shiftTable[e])}function Sa(s){let t=s>>10;return mn.uint32View[0]=mn.mantissaTable[mn.offsetTable[t]+(1023&s)]+mn.exponentTable[t],mn.floatView[0]}var ch=class{static toHalfFloat(t){return ni(t)}static fromHalfFloat(t){return Sa(t)}},Me=new R,bl=new rt,S_=0,te=class extends ri{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ys,this.updateRanges=[],this.gpuType=Xe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bl.fromBufferAttribute(this,e),bl.applyMatrix3(t),this.setXY(e,bl.x,bl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ke(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Gt(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ke(e,this.array)),e}setX(t,e){return this.normalized&&(e=Gt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ke(e,this.array)),e}setY(t,e){return this.normalized&&(e=Gt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ke(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Gt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ke(e,this.array)),e}setW(t,e){return this.normalized&&(e=Gt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Gt(e,this.array),i=Gt(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Gt(e,this.array),i=Gt(i,this.array),n=Gt(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Gt(e,this.array),i=Gt(i,this.array),n=Gt(n,this.array),r=Gt(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ys&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}},uh=class extends te{constructor(t,e,i){super(new Int8Array(t),e,i)}},dh=class extends te{constructor(t,e,i){super(new Uint8Array(t),e,i)}},ph=class extends te{constructor(t,e,i){super(new Uint8ClampedArray(t),e,i)}},mh=class extends te{constructor(t,e,i){super(new Int16Array(t),e,i)}},Ts=class extends te{constructor(t,e,i){super(new Uint16Array(t),e,i)}},fh=class extends te{constructor(t,e,i){super(new Int32Array(t),e,i)}},ws=class extends te{constructor(t,e,i){super(new Uint32Array(t),e,i)}},gh=class extends te{constructor(t,e,i){super(new Uint16Array(t),e,i),this.isFloat16BufferAttribute=!0}getX(t){let e=Sa(this.array[t*this.itemSize]);return this.normalized&&(e=Ke(e,this.array)),e}setX(t,e){return this.normalized&&(e=Gt(e,this.array)),this.array[t*this.itemSize]=ni(e),this}getY(t){let e=Sa(this.array[t*this.itemSize+1]);return this.normalized&&(e=Ke(e,this.array)),e}setY(t,e){return this.normalized&&(e=Gt(e,this.array)),this.array[t*this.itemSize+1]=ni(e),this}getZ(t){let e=Sa(this.array[t*this.itemSize+2]);return this.normalized&&(e=Ke(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Gt(e,this.array)),this.array[t*this.itemSize+2]=ni(e),this}getW(t){let e=Sa(this.array[t*this.itemSize+3]);return this.normalized&&(e=Ke(e,this.array)),e}setW(t,e){return this.normalized&&(e=Gt(e,this.array)),this.array[t*this.itemSize+3]=ni(e),this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Gt(e,this.array),i=Gt(i,this.array)),this.array[t+0]=ni(e),this.array[t+1]=ni(i),this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Gt(e,this.array),i=Gt(i,this.array),n=Gt(n,this.array)),this.array[t+0]=ni(e),this.array[t+1]=ni(i),this.array[t+2]=ni(n),this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Gt(e,this.array),i=Gt(i,this.array),n=Gt(n,this.array),r=Gt(r,this.array)),this.array[t+0]=ni(e),this.array[t+1]=ni(i),this.array[t+2]=ni(n),this.array[t+3]=ni(r),this}},vt=class extends te{constructor(t,e,i){super(new Float32Array(t),e,i)}},b_=new Ae,da=new R,ed=new R,be=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):b_.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;da.subVectors(t,this.center);let e=da.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=.5*(i-this.radius);this.center.addScaledVector(da,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ed.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(da.copy(t.center).add(ed)),this.expandByPoint(da.copy(t.center).sub(ed))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},T_=0,_i=new Lt,id=new Zt,ns=new R,hi=new Ae,pa=new Ae,Le=new R,Nt=class s extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new((function(e){for(let i=e.length-1;i>=0;--i)if(e[i]>=65535)return!0;return!1})(t)?ws:Ts)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,i){return _i.makeTranslation(t,e,i),this.applyMatrix4(_i),this}scale(t,e,i){return _i.makeScale(t,e,i),this.applyMatrix4(_i),this}lookAt(t){return id.lookAt(t),id.updateMatrix(),this.applyMatrix4(id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ae);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new be);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(t){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(hi.min,pa.min),hi.expandByPoint(Le),Le.addVectors(hi.max,pa.max),hi.expandByPoint(Le)):(hi.expandByPoint(pa.min),hi.expandByPoint(pa.max))}hi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Le.fromBufferAttribute(o,l),h&&(ns.fromBufferAttribute(t,l),Le.add(ns)),n=Math.max(n,i.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new te(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let D=0;D<i.count;D++)o[D]=new R,h[D]=new R;let l=new R,c=new R,u=new R,d=new rt,p=new rt,f=new rt,m=new R,v=new R;function g(D,C,I){l.fromBufferAttribute(i,D),c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,I),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,C),f.fromBufferAttribute(r,I),c.sub(l),u.sub(l),p.sub(d),f.sub(d);let U=1/(p.x*f.y-f.x*p.y);isFinite(U)&&(m.copy(c).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(U),v.copy(u).multiplyScalar(p.x).addScaledVector(c,-f.x).multiplyScalar(U),o[D].add(m),o[C].add(m),o[I].add(m),h[D].add(v),h[C].add(v),h[I].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,C=_.length;D<C;++D){let I=_[D],U=I.start;for(let O=U,V=U+I.count;O<V;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let x=new R,y=new R,S=new R,M=new R;function w(D){S.fromBufferAttribute(n,D),M.copy(S);let C=o[D];x.copy(C),x.sub(S.multiplyScalar(S.dot(C))).normalize(),y.crossVectors(M,C);let I=y.dot(h[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,I)}for(let D=0,C=_.length;D<C;++D){let I=_[D],U=I.start;for(let O=U,V=U+I.count;O<V;O+=3)w(t.getX(O+0)),w(t.getX(O+1)),w(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new te(new Float32Array(3*e.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new R,r=new R,a=new R,o=new R,h=new R,l=new R,c=new R,u=new R;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),m=t.getX(d+1),v=t.getX(d+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,v),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),o.fromBufferAttribute(i,f),h.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),o.add(c),h.add(c),l.add(c),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(m,h.x,h.y,h.z),i.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,h){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(h.length*c),p=0,f=0;for(let m=0,v=h.length;m<v;m++){p=o.isInterleavedBufferAttribute?h[m]*o.data.stride+o.offset:h[m]*c;for(let g=0;g<c;g++)d[f++]=l[p++]}return new te(d,c,u)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let h=t(n[o],i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let h=[],l=r[o];for(let c=0,u=l.length;c<u;c++){let d=t(l[c],i);h.push(d)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let l=i[h];t.data.attributes[h]=l.toJSON(t.data)}let n={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];c.push(p.toJSON(t.data))}c.length>0&&(n[h]=c,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let c=n[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],u=r[l];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ys,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Je=new R,kn=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ke(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Gt(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Gt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Gt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Gt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Gt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ke(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ke(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ke(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ke(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Gt(e,this.array),i=Gt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Gt(e,this.array),i=Gt(i,this.array),n=Gt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Gt(e,this.array),i=Gt(i,this.array),n=Gt(n,this.array),r=Gt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ss("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new te(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ss("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rs,w_=0,Ce=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w_++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nn,this.stencilZFail=Nn,this.stencilZPass=Nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ut(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i:ut(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Nn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Nn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Es=class extends Ce{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ma=new R,ss=new R,as=new R,os=new rt,fa=new rt,Vg=new Lt,Tl=new R,ga=new R,wl=new R,Vm=new rt,nd=new rt,Hm=new rt,Da=class extends Zt{constructor(t=new Es){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new Nt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Sr(e,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new kn(i,3,0,!1)),rs.setAttribute("uv",new kn(i,2,3,!1))}this.geometry=rs,this.material=t,this.center=new rt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&Tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),Vg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-as.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;El(Tl.set(-.5,-.5,0),as,a,ss,n,r),El(ga.set(.5,-.5,0),as,a,ss,n,r),El(wl.set(.5,.5,0),as,a,ss,n,r),Vm.set(0,0),nd.set(1,0),Hm.set(1,1);let o=t.ray.intersectTriangle(Tl,ga,wl,!1,ma);if(o===null&&(El(ga.set(-.5,.5,0),as,a,ss,n,r),nd.set(0,1),o=t.ray.intersectTriangle(Tl,wl,ga,!1,ma),o===null))return;let h=t.ray.origin.distanceTo(ma);h<t.near||h>t.far||e.push({distance:h,point:ma.clone(),uv:Ii.getInterpolation(ma,Tl,ga,wl,Vm,nd,Hm,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function El(s,t,e,i,n,r){os.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(fa.x=r*os.x-n*os.y,fa.y=n*os.x+r*os.y):fa.copy(os),s.copy(t),s.x+=fa.x,s.y+=fa.y,s.applyMatrix4(Vg)}var Al=new R,Wm=new R,Na=class extends Zt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let i=0,n=e.length;i<n;i++){let r=e[i];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,i=0){e=Math.abs(e);let n=this.levels,r;for(r=0;r<n.length&&!(e<n[r].distance);r++);return n.splice(r,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){let n=e.splice(i,1);return this.remove(n[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let i,n;for(i=1,n=e.length;i<n;i++){let r=e[i].distance;if(e[i].object.visible&&(r-=r*e[i].hysteresis),t<r)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){Al.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Al);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Al.setFromMatrixPosition(t.matrixWorld),Wm.setFromMatrixPosition(this.matrixWorld);let i=Al.distanceTo(Wm)/t.zoom,n,r;for(e[0].object.visible=!0,n=1,r=e.length;n<r;n++){let a=e[n].distance;if(e[n].object.visible&&(a-=a*e[n].hysteresis),!(i>=a))break;e[n-1].object.visible=!1,e[n].object.visible=!0}for(this._currentLevel=n-1;n<r;n++)e[n].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let i=this.levels;for(let n=0,r=i.length;n<r;n++){let a=i[n];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},dn=new R,rd=new R,Cl=new R,In=new R,sd=new R,Rl=new R,ad=new R,Oi=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){rd.copy(t).add(e).multiplyScalar(.5),Cl.copy(e).sub(t).normalize(),In.copy(this.origin).sub(rd);let r=.5*t.distanceTo(e),a=-this.direction.dot(Cl),o=In.dot(this.direction),h=-In.dot(Cl),l=In.lengthSq(),c=Math.abs(1-a*a),u,d,p,f;if(c>0)if(u=a*h-o,d=a*o-h,f=r*c,u>=0)if(d>=-f)if(d<=f){let m=1/c;u*=m,d*=m,p=u*(u+a*d+2*o)+d*(a*u+d+2*h)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*h)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*h)+l;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-h),r),p=-u*u+d*(d+2*h)+l):d<=f?(u=0,d=Math.min(Math.max(-r,-h),r),p=d*(d+2*h)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-h),r),p=-u*u+d*(d+2*h)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*h)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(rd).addScaledVector(Cl,d),p}intersectSphere(t,e){dn.subVectors(t.center,this.origin);let i=dn.dot(this.direction),n=dn.dot(dn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,h=i+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,h,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),i>a||r>n?null:((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,h=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,h=(t.min.z-d.z)*u),i>h||o>n?null:((o>i||i!=i)&&(i=o),(h<n||n!=n)&&(n=h),n<0?null:this.at(i>=0?i:n,e)))}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,i,n,r){sd.subVectors(e,t),Rl.subVectors(i,t),ad.crossVectors(sd,Rl);let a,o=this.direction.dot(ad);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}In.subVectors(this.origin,t);let h=a*this.direction.dot(Rl.crossVectors(In,Rl));if(h<0)return null;let l=a*this.direction.dot(sd.cross(In));if(l<0||h+l>o)return null;let c=-a*In.dot(ad);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fi=class extends Ce{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xm=new Lt,rr=new Oi,Pl=new be,jm=new R,Il=new R,Ll=new R,Dl=new R,od=new R,Nl=new R,qm=new R,Ul=new R,Jt=class extends Zt{constructor(t=new Nt,e=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Nl.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let c=o[h],u=r[h];c!==0&&(od.fromBufferAttribute(u,t),a?Nl.addScaledVector(od,c):Nl.addScaledVector(od.sub(e),c))}e.add(Nl)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(r),rr.copy(t.ray).recast(t.near),Pl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Pl,jm)===null||rr.origin.distanceToSquared(jm)>(t.far-t.near)**2))return;Xm.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Xm),i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(t,e,rr)}}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,m=d.length;f<m;f++){let v=d[f],g=a[v.materialIndex];for(let _=Math.max(v.start,p.start),x=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));_<x;_+=3)n=Ol(this,g,t,i,l,c,u,o.getX(_),o.getX(_+1),o.getX(_+2)),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=v.materialIndex,e.push(n))}else for(let f=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);f<m;f+=3)n=Ol(this,a,t,i,l,c,u,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),e.push(n));else if(h!==void 0)if(Array.isArray(a))for(let f=0,m=d.length;f<m;f++){let v=d[f],g=a[v.materialIndex];for(let _=Math.max(v.start,p.start),x=Math.min(h.count,Math.min(v.start+v.count,p.start+p.count));_<x;_+=3)n=Ol(this,g,t,i,l,c,u,_,_+1,_+2),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=v.materialIndex,e.push(n))}else for(let f=Math.max(0,p.start),m=Math.min(h.count,p.start+p.count);f<m;f+=3)n=Ol(this,a,t,i,l,c,u,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}};function Ol(s,t,e,i,n,r,a,o,h,l){s.getVertexPosition(o,Il),s.getVertexPosition(h,Ll),s.getVertexPosition(l,Dl);let c=(function(u,d,p,f,m,v,g,_){let x;if(x=d.side===1?f.intersectTriangle(g,v,m,!0,_):f.intersectTriangle(m,v,g,d.side===0,_),x===null)return null;Ul.copy(_),Ul.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(Ul);return y<p.near||y>p.far?null:{distance:y,point:Ul.clone(),object:u}})(s,t,e,i,Il,Ll,Dl,qm);if(c){let u=new R;Ii.getBarycoord(qm,Il,Ll,Dl,u),n&&(c.uv=Ii.getInterpolatedAttribute(n,o,h,l,u,new rt)),r&&(c.uv1=Ii.getInterpolatedAttribute(r,o,h,l,u,new rt)),a&&(c.normal=Ii.getInterpolatedAttribute(a,o,h,l,u,new R),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:h,c:l,normal:new R,materialIndex:0};Ii.getNormal(Il,Ll,Dl,d.normal),c.face=d,c.barycoord=u}return c}var _a=new ne,Ym=new ne,Zm=new ne,E_=new ne,Jm=new Lt,Fl=new R,ld=new be,Km=new Lt,hd=new Oi,Ua=class extends Jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new Lt,this.bindMatrixInverse=new Lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ae),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Fl),this.boundingBox.expandByPoint(Fl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new be),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Fl),this.boundingSphere.expandByPoint(Fl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ld.copy(this.boundingSphere),ld.applyMatrix4(n),t.ray.intersectsSphere(ld)!==!1&&(Km.copy(n).invert(),hd.copy(t.ray).applyMatrix4(Km),this.boundingBox!==null&&hd.intersectsBox(this.boundingBox)===!1||this._computeIntersections(t,e,hd)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ne,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lp?this.bindMatrixInverse.copy(this.bindMatrix).invert():ut("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;Ym.fromBufferAttribute(n.attributes.skinIndex,t),Zm.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(_a.copy(e),e.set(0,0,0,0)):(_a.set(...e,1),e.set(0,0,0)),_a.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Zm.getComponent(r);if(a!==0){let o=Ym.getComponent(r);Jm.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(E_.copy(_a).applyMatrix4(Jm),a)}}return e.isVector4&&(e.w=_a.w),e.applyMatrix4(this.bindMatrixInverse)}},As=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},He=class extends me{constructor(t=null,e=1,i=1,n,r,a,o,h,l=1003,c=1003,u,d){super(null,a,o,h,l,c,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$m=new Lt,A_=new Lt,Oa=class s{constructor(t=[],e=[]){this.uuid=ui(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(16*t.length),e.length===0)this.calculateInverses();else if(t.length!==e.length){ut("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Lt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Lt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:A_;$m.multiplyMatrices(o,e[r]),$m.toArray(i,16*r)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(4*this.bones.length);t=4*Math.ceil(t/4),t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new He(e,t,t,Qe,Xe);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],a=e[r];a===void 0&&(ut("Skeleton: No bone found with UUID:",r),a=new As),this.bones.push(a),this.boneInverses.push(new Lt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},gn=class extends te{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new Lt,Qm=new Lt,Bl=[],tf=new Ae,C_=new Lt,va=new Jt,xa=new be,br=class extends Jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gn(new Float32Array(16*i),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,C_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ae),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ls),tf.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new be),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ls),xa.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=t*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[r+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(i),t.ray.intersectsSphere(xa)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ls),Qm.multiplyMatrices(i,ls),va.matrixWorld=Qm,va.raycast(t,Bl);for(let a=0,o=Bl.length;a<o;a++){let h=Bl[a];h.instanceId=r,h.object=this,e.push(h)}Bl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,16*t),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new He(new Float32Array(n*this.count),n,this.count,Xo,Xe));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,h=n*t;return r[h]=o,r.set(i,h+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cd=new R,R_=new R,P_=new Bt,ci=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=cd.subVectors(i,e).cross(R_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(cd),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||P_.getNormalMatrix(t),n=this.coplanarPoint(cd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new be,I_=new rt(.5,.5),zl=new R,_n=class{constructor(t=new ci,e=new ci,i=new ci,n=new ci,r=new ci,a=new ci){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=2e3,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],h=r[2],l=r[3],c=r[4],u=r[5],d=r[6],p=r[7],f=r[8],m=r[9],v=r[10],g=r[11],_=r[12],x=r[13],y=r[14],S=r[15];if(n[0].setComponents(l-a,p-c,g-f,S-_).normalize(),n[1].setComponents(l+a,p+c,g+f,S+_).normalize(),n[2].setComponents(l+o,p+u,g+m,S+x).normalize(),n[3].setComponents(l-o,p-u,g-m,S-x).normalize(),i)n[4].setComponents(h,d,v,y).normalize(),n[5].setComponents(l-h,p-d,g-v,S-y).normalize();else if(n[4].setComponents(l-h,p-d,g-v,S-y).normalize(),e===Ui)n[5].setComponents(l+h,p+d,g+v,S+y).normalize();else{if(e!==Bn)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);n[5].setComponents(h,d,v,y).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){sr.center.set(0,0,0);let e=I_.distanceTo(t.center);return sr.radius=.7071067811865476+e,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(zl.x=n.normal.x>0?t.max.x:t.min.x,zl.y=n.normal.y>0?t.max.y:t.min.y,zl.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(zl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ji=new Lt,Ki=new _n,Fa=class s{constructor(){this.coordinateSystem=Ui}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ki.setFromProjectionMatrix(Ji,n.coordinateSystem,n.reversedDepth),Ki.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ki.setFromProjectionMatrix(Ji,n.coordinateSystem,n.reversedDepth),Ki.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ki.setFromProjectionMatrix(Ji,n.coordinateSystem,n.reversedDepth),Ki.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ki.setFromProjectionMatrix(Ji,n.coordinateSystem,n.reversedDepth),Ki.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ki.setFromProjectionMatrix(Ji,n.coordinateSystem,n.reversedDepth),Ki.containsPoint(t))return!0}return!1}clone(){return new s}};function ud(s,t){return s-t}function L_(s,t){return s.z-t.z}function D_(s,t){return t.z-s.z}var Ad=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,n){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},ii=new Lt,N_=new gt(1,1,1),ef=new _n,U_=new Fa,kl=new Ae,ar=new be,ya=new R,nf=new R,O_=new R,dd=new Ad,Ve=new Jt,Gl=[];function F_(s,t,e=0){let i=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let n=s.count;for(let r=0;r<n;r++)for(let a=0;a<i;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*i);t.needsUpdate=!0}function or(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let i=0;i<e;i++)t[i]=s[i]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Ba=class extends Jt{constructor(t,e,i=2*e,n){super(new Nt,n),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(4*this._maxInstanceCount);t=4*Math.ceil(t/4),t=Math.max(t,4);let e=new Float32Array(t*t*4),i=new He(e,t,t,Qe,Xe);this._matricesTexture=i}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),i=new He(e,t,t,ia,Vi);this._indirectTexture=i}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),i=new He(e,t,t,Qe,Xe);i.colorSpace=Wt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(t){let e=this.geometry,i=this._maxVertexCount,n=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:h,normalized:l}=a,c=new o.constructor(i*h),u=new te(c,h,l);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=i>65535?new Uint32Array(n):new Uint16Array(n);e.setIndex(new te(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in e.attributes){if(!t.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let n=t.getAttribute(i),r=e.getAttribute(i);if(n.itemSize!==r.itemSize||n.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ae);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,ii),this.getBoundingBoxAt(r,kl).applyMatrix4(ii),t.union(kl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new be);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,ii),this.getBoundingSphereAt(r,ar).applyMatrix4(ii),t.union(ar)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let e={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(ud),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=e):(i=this._instanceInfo.length,this._instanceInfo.push(e));let n=this._matricesTexture;ii.identity().toArray(n.image.data,16*i),n.needsUpdate=!0;let r=this._colorsTexture;return r&&(N_.toArray(r.image.data,4*i),r.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,i=-1){this._initializeGeometry(t),this._validateGeometry(t);let n={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;n.vertexStart=this._nextVertexStart,n.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(n.indexStart=this._nextIndexStart,n.reservedIndexCount=i===-1?a.count:i),n.indexStart!==-1&&n.indexStart+n.reservedIndexCount>this._maxIndexCount||n.vertexStart+n.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let o;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(ud),o=this._availableGeometryIds.shift(),r[o]=n):(o=this._geometryCount,this._geometryCount++,r.push(n)),this.setGeometryAt(o,t),this._nextIndexStart=n.indexStart+n.reservedIndexCount,this._nextVertexStart=n.vertexStart+n.reservedVertexCount,o}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let i=this.geometry,n=i.getIndex()!==null,r=i.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(n&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let h=o.vertexStart,l=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let c in i.attributes){let u=e.getAttribute(c),d=i.getAttribute(c);F_(u,d,h);let p=u.itemSize;for(let f=u.count,m=l;f<m;f++){let v=h+f;for(let g=0;g<p;g++)d.setComponent(v,g,0)}d.needsUpdate=!0,d.addUpdateRange(h*p,l*p)}if(n){let c=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let d=0;d<a.count;d++)r.setX(c+d,h+a.getX(d));for(let d=a.count,p=u;d<p;d++)r.setX(c+d,h);r.needsUpdate=!0,r.addUpdateRange(c,o.reservedIndexCount)}return o.start=n?o.indexStart:o.vertexStart,o.count=n?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let i=this._instanceInfo;for(let n=0,r=i.length;n<r;n++)i[n].active&&i[n].geometryIndex===t&&this.deleteInstance(n);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,i=this._geometryInfo,n=i.map((a,o)=>o).sort((a,o)=>i[a].vertexStart-i[o].vertexStart),r=this.geometry;for(let a=0,o=i.length;a<o;a++){let h=n[a],l=i[h];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==e){let{indexStart:c,vertexStart:u,reservedIndexCount:d}=l,p=r.index,f=p.array,m=t-u;for(let v=c;v<c+d;v++)f[v]=f[v]+m;p.array.copyWithin(e,c,c+d),p.addUpdateRange(e,d),p.needsUpdate=!0,l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:c,reservedVertexCount:u}=l,d=r.attributes;for(let p in d){let f=d[p],{array:m,itemSize:v}=f;m.copyWithin(t*v,c*v,(c+u)*v),f.addUpdateRange(t*v,u*v),f.needsUpdate=!0}l.vertexStart=t}t+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingBox===null){let r=new Ae,a=i.index,o=i.attributes.position;for(let h=n.start,l=n.start+n.count;h<l;h++){let c=h;a&&(c=a.getX(c)),r.expandByPoint(ya.fromBufferAttribute(o,c))}n.boundingBox=r}return e.copy(n.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingSphere===null){let r=new be;this.getBoundingBoxAt(t,kl),kl.getCenter(r.center);let a=i.index,o=i.attributes.position,h=0;for(let l=n.start,c=n.start+n.count;l<c;l++){let u=l;a&&(u=a.getX(u)),ya.fromBufferAttribute(o,u),h=Math.max(h,r.center.distanceToSquared(ya))}r.radius=Math.sqrt(h),n.boundingSphere=r}return e.copy(n.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let i=this._matricesTexture,n=this._matricesTexture.image.data;return e.toArray(n,16*t),i.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,16*t)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,4*t),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,4*t)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e||(this._instanceInfo[t].visible=e,this._visibilityChanged=!0),this}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let i=this._geometryInfo[t];return e.vertexStart=i.vertexStart,e.vertexCount=i.vertexCount,e.reservedVertexCount=i.reservedVertexCount,e.indexStart=i.indexStart,e.indexCount=i.indexCount,e.reservedIndexCount=i.reservedIndexCount,e.start=i.start,e.count=i.count,e}setInstanceCount(t){let e=this._availableInstanceIds,i=this._instanceInfo;for(e.sort(ud);e[e.length-1]===i.length-1;)i.pop(),e.pop();if(t<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let n=new Int32Array(t),r=new Int32Array(t);or(this._multiDrawCounts,n),or(this._multiDrawStarts,r),this._multiDrawCounts=n,this._multiDrawStarts=r,this._maxInstanceCount=t;let a=this._indirectTexture,o=this._matricesTexture,h=this._colorsTexture;a.dispose(),this._initIndirectTexture(),or(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),or(o.image.data,this._matricesTexture.image.data),h&&(h.dispose(),this._initColorsTexture(),or(h.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(a=>a.indexStart+a.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let n=this.geometry;n.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Nt,this._initializeGeometry(n));let r=this.geometry;n.index&&or(n.index.array,r.index.array);for(let a in n.attributes)or(n.attributes[a].array,r.attributes[a].array)}raycast(t,e){let i=this._instanceInfo,n=this._geometryInfo,r=this.matrixWorld,a=this.geometry;Ve.material=this.material,Ve.geometry.index=a.index,Ve.geometry.attributes=a.attributes,Ve.geometry.boundingBox===null&&(Ve.geometry.boundingBox=new Ae),Ve.geometry.boundingSphere===null&&(Ve.geometry.boundingSphere=new be);for(let o=0,h=i.length;o<h;o++){if(!i[o].visible||!i[o].active)continue;let l=i[o].geometryIndex,c=n[l];Ve.geometry.setDrawRange(c.start,c.count),this.getMatrixAt(o,Ve.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,Ve.geometry.boundingBox),this.getBoundingSphereAt(l,Ve.geometry.boundingSphere),Ve.raycast(t,Gl);for(let u=0,d=Gl.length;u<d;u++){let p=Gl[u];p.object=this,p.batchId=o,e.push(p)}Gl.length=0}Ve.material=null,Ve.geometry.index=null,Ve.geometry.attributes={},Ve.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,i,n,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=n.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,h=1;r.wireframe&&(h=2,o=n.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,d=this._geometryInfo,p=this.perObjectFrustumCulled,f=this._indirectTexture,m=f.image.data,v=i.isArrayCamera?U_:ef;p&&!i.isArrayCamera&&(ii.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),ef.setFromProjectionMatrix(ii,i.coordinateSystem,i.reversedDepth));let g=0;if(this.sortObjects){ii.copy(this.matrixWorld).invert(),ya.setFromMatrixPosition(i.matrixWorld).applyMatrix4(ii),nf.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(ii);for(let y=0,S=l.length;y<S;y++)if(l[y].visible&&l[y].active){let M=l[y].geometryIndex;this.getMatrixAt(y,ii),this.getBoundingSphereAt(M,ar).applyMatrix4(ii);let w=!1;if(p&&(w=!v.intersectsSphere(ar,i)),!w){let D=d[M],C=O_.subVectors(ar.center,ya).dot(nf);dd.push(D.start,D.count,C,y)}}let _=dd.list,x=this.customSort;x===null?_.sort(r.transparent?D_:L_):x.call(this,_,i);for(let y=0,S=_.length;y<S;y++){let M=_[y];c[g]=M.start*o*h,u[g]=M.count*h,m[g]=M.index,g++}dd.reset()}else for(let _=0,x=l.length;_<x;_++)if(l[_].visible&&l[_].active){let y=l[_].geometryIndex,S=!1;if(p&&(this.getMatrixAt(_,ii),this.getBoundingSphereAt(y,ar).applyMatrix4(ii),S=!v.intersectsSphere(ar,i)),!S){let M=d[y];c[g]=M.start*o*h,u[g]=M.count*h,m[g]=_,g++}}f.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(t,e,i,n,r,a){this.onBeforeRender(t,null,n,r,a)}},De=class extends Ce{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},_h=new R,vh=new R,rf=new Lt,Ma=new Oi,Vl=new be,pd=new R,sf=new R,Bi=class extends Zt{constructor(t=new Nt,e=new De){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)_h.fromBufferAttribute(e,n-1),vh.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=_h.distanceTo(vh);t.setAttribute("lineDistance",new vt(i,1))}else ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vl.copy(i.boundingSphere),Vl.applyMatrix4(n),Vl.radius+=r,t.ray.intersectsSphere(Vl)===!1)return;rf.copy(n).invert(),Ma.copy(t.ray).applyMatrix4(rf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=d,m=p-1;f<m;f+=l){let v=c.getX(f),g=c.getX(f+1),_=Hl(this,t,Ma,h,v,g,f);_&&e.push(_)}if(this.isLineLoop){let f=c.getX(p-1),m=c.getX(d),v=Hl(this,t,Ma,h,f,m,p-1);v&&e.push(v)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,m=p-1;f<m;f+=l){let v=Hl(this,t,Ma,h,f,f+1,f);v&&e.push(v)}if(this.isLineLoop){let f=Hl(this,t,Ma,h,p-1,d,p-1);f&&e.push(f)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function Hl(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(_h.fromBufferAttribute(o,n),vh.fromBufferAttribute(o,r),e.distanceSqToSegment(_h,vh,pd,sf)>i)return;pd.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(pd);return h<t.near||h>t.far?void 0:{distance:h,point:sf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var af=new R,of=new R,pi=class extends Bi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)af.fromBufferAttribute(e,n),of.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+af.distanceTo(of);t.setAttribute("lineDistance",new vt(i,1))}else ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},za=class extends Bi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Cs=class extends Ce{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lf=new Lt,Cd=new Oi,Wl=new be,Xl=new R,ka=class extends Zt{constructor(t=new Nt,e=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(n),Wl.radius+=r,t.ray.intersectsSphere(Wl)===!1)return;lf.copy(n).invert(),Cd.copy(t.ray).applyMatrix4(lf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=i.index,c=i.attributes.position;if(l!==null)for(let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);u<d;u++){let p=l.getX(u);Xl.fromBufferAttribute(c,p),hf(Xl,p,h,n,t,e,this)}else for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++)Xl.fromBufferAttribute(c,u),hf(Xl,u,h,n,t,e,this)}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function hf(s,t,e,i,n,r,a){let o=Cd.distanceSqToPoint(s);if(o<e){let h=new R;Cd.closestPointToPoint(s,h),h.applyMatrix4(i);let l=n.ray.origin.distanceTo(h);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ga=class extends me{constructor(t,e,i,n,r=1006,a=1006,o,h,l){super(t,e,i,n,r,a,o,h,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let c=this;"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(function u(){c.needsUpdate=!0,c._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;!("requestVideoFrameCallback"in t)&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},xh=class extends Ga{constructor(t,e,i,n,r,a,o,h){super({},t,e,i,n,r,a,o,h),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},yh=class extends me{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=We,this.minFilter=We,this.generateMipmaps=!1,this.needsUpdate=!0}},Tr=class extends me{constructor(t,e,i,n,r,a,o,h,l,c,u,d){super(null,a,o,h,l,c,n,r,u,d),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Mh=class extends Tr{constructor(t,e,i,n,r,a){super(t,e,i,r,a),this.isCompressedArrayTexture=!0,this.image.depth=n,this.wrapR=di,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Sh=class extends Tr{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,bn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Gn=class extends me{constructor(t=[],e=301,i,n,r,a,o,h,l,c){super(t,e,i,n,r,a,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bh=class extends me{constructor(t,e,i,n,r,a,o,h,l){super(t,e,i,n,r,a,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Th=class extends me{constructor(t,e,i,n,r,a,o,h,l){super(t,e,i,n,r,a,o,h,l),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let c=t?t.parentNode:null;c!==null&&"requestPaint"in c&&(c.onpaint=()=>{this.needsUpdate=!0},c.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},nn=class extends me{constructor(t,e,i=1014,n,r,a,o=1003,h=1003,l,c=1026,u=1){if(c!==Tn&&c!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},n,r,a,o,h,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Li(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Va=class extends nn{constructor(t,e=1014,i=301,n,r,a=1003,o=1003,h,l=1026){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,n,r,a,o,h,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rs=class extends me{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rn=class s extends Nt{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let h=[],l=[],c=[],u=[],d=0,p=0;function f(m,v,g,_,x,y,S,M,w,D,C){let I=y/w,U=S/D,O=y/2,V=S/2,k=M/2,G=w+1,q=D+1,N=0,H=0,Y=new R;for(let K=0;K<q;K++){let ht=K*U-V;for(let ct=0;ct<G;ct++){let Q=ct*I-O;Y[m]=Q*_,Y[v]=ht*x,Y[g]=k,l.push(Y.x,Y.y,Y.z),Y[m]=0,Y[v]=0,Y[g]=M>0?1:-1,c.push(Y.x,Y.y,Y.z),u.push(ct/w),u.push(1-K/D),N+=1}}for(let K=0;K<D;K++)for(let ht=0;ht<w;ht++){let ct=d+ht+G*K,Q=d+ht+G*(K+1),ot=d+(ht+1)+G*(K+1),at=d+(ht+1)+G*K;h.push(ct,Q,at),h.push(Q,ot,at),H+=6}o.addGroup(p,H,C),p+=H,d+=N}f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(h),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ha=class s extends Nt{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],h=[],l=[],c=e/2,u=Math.PI/2*t,d=e,p=2*u+d,f=2*i+r,m=n+1,v=new R,g=new R;for(let _=0;_<=f;_++){let x=0,y=0,S=0,M=0;if(_<=i){let C=_/i,I=C*Math.PI/2;y=-c-t*Math.cos(I),S=t*Math.sin(I),M=-t*Math.cos(I),x=C*u}else if(_<=i+r){let C=(_-i)/r;y=C*e-c,S=t,M=0,x=u+C*d}else{let C=(_-i-r)/i,I=C*Math.PI/2;y=c+t*Math.sin(I),S=t*Math.cos(I),M=t*Math.sin(I),x=u+d+C*u}let w=Math.max(0,Math.min(1,x/p)),D=0;_===0?D=.5/n:_===f&&(D=-.5/n);for(let C=0;C<=n;C++){let I=C/n,U=I*Math.PI*2,O=Math.sin(U),V=Math.cos(U);g.x=-S*V,g.y=y,g.z=S*O,o.push(g.x,g.y,g.z),v.set(-S*V,M,S*O),v.normalize(),h.push(v.x,v.y,v.z),l.push(I+D,w)}if(_>0){let C=(_-1)*m;for(let I=0;I<n;I++){let U=C+I,O=C+I+1,V=_*m+I,k=_*m+I+1;a.push(U,O,V),a.push(O,k,V)}}}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Wa=class s extends Nt{constructor(t=1,e=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],h=[],l=new R,c=new rt;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*n;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,h.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ps=class s extends Nt{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,h=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};let l=this;n=Math.floor(n),r=Math.floor(r);let c=[],u=[],d=[],p=[],f=0,m=[],v=i/2,g=0;function _(x){let y=f,S=new rt,M=new R,w=0,D=x===!0?t:e,C=x===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,v*C,0),d.push(0,C,0),p.push(.5,.5),f++;let I=f;for(let U=0;U<=n;U++){let O=U/n*h+o,V=Math.cos(O),k=Math.sin(O);M.x=D*k,M.y=v*C,M.z=D*V,u.push(M.x,M.y,M.z),d.push(0,C,0),S.x=.5*V+.5,S.y=.5*k*C+.5,p.push(S.x,S.y),f++}for(let U=0;U<n;U++){let O=y+U,V=I+U;x===!0?c.push(V,V+1,O):c.push(V+1,V,O),w+=3}l.addGroup(g,w,x===!0?1:2),g+=w}(function(){let x=new R,y=new R,S=0,M=(e-t)/i;for(let w=0;w<=r;w++){let D=[],C=w/r,I=C*(e-t)+t;for(let U=0;U<=n;U++){let O=U/n,V=O*h+o,k=Math.sin(V),G=Math.cos(V);y.x=I*k,y.y=-C*i+v,y.z=I*G,u.push(y.x,y.y,y.z),x.set(k,M,G).normalize(),d.push(x.x,x.y,x.z),p.push(O,1-C),D.push(f++)}m.push(D)}for(let w=0;w<n;w++)for(let D=0;D<r;D++){let C=m[D][w],I=m[D+1][w],U=m[D+1][w+1],O=m[D][w+1];(t>0||D!==0)&&(c.push(C,I,O),S+=3),(e>0||D!==r-1)&&(c.push(I,U,O),S+=3)}l.addGroup(g,S,0),g+=S})(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Is=class s extends Ps{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=2*Math.PI){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vn=class s extends Nt{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];function o(p,f,m,v){let g=v+1,_=[];for(let x=0;x<=g;x++){_[x]=[];let y=p.clone().lerp(m,x/g),S=f.clone().lerp(m,x/g),M=g-x;for(let w=0;w<=M;w++)_[x][w]=w===0&&x===g?y:y.clone().lerp(S,w/M)}for(let x=0;x<g;x++)for(let y=0;y<2*(g-x)-1;y++){let S=Math.floor(y/2);y%2==0?(h(_[x][S+1]),h(_[x+1][S]),h(_[x][S])):(h(_[x][S+1]),h(_[x+1][S+1]),h(_[x+1][S]))}}function h(p){r.push(p.x,p.y,p.z)}function l(p,f){let m=3*p;f.x=t[m+0],f.y=t[m+1],f.z=t[m+2]}function c(p,f,m,v){v<0&&p.x===1&&(a[f]=p.x-1),m.x===0&&m.z===0&&(a[f]=v/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new R,m=new R,v=new R;for(let g=0;g<e.length;g+=3)l(e[g+0],f),l(e[g+1],m),l(e[g+2],v),o(f,m,v,p)})(n),(function(p){let f=new R;for(let m=0;m<r.length;m+=3)f.x=r[m+0],f.y=r[m+1],f.z=r[m+2],f.normalize().multiplyScalar(p),r[m+0]=f.x,r[m+1]=f.y,r[m+2]=f.z})(i),(function(){let p=new R;for(let f=0;f<r.length;f+=3){p.x=r[f+0],p.y=r[f+1],p.z=r[f+2];let m=u(p)/2/Math.PI+.5,v=d(p)/Math.PI+.5;a.push(m,1-v)}(function(){let f=new R,m=new R,v=new R,g=new R,_=new rt,x=new rt,y=new rt;for(let S=0,M=0;S<r.length;S+=9,M+=6){f.set(r[S+0],r[S+1],r[S+2]),m.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),_.set(a[M+0],a[M+1]),x.set(a[M+2],a[M+3]),y.set(a[M+4],a[M+5]),g.copy(f).add(m).add(v).divideScalar(3);let w=u(g);c(_,M+0,f,w),c(x,M+2,m,w),c(y,M+4,v,w)}})(),(function(){for(let f=0;f<a.length;f+=6){let m=a[f+0],v=a[f+2],g=a[f+4],_=Math.max(m,v,g),x=Math.min(m,v,g);_>.9&&x<.1&&(m<.2&&(a[f+0]+=1),v<.2&&(a[f+2]+=1),g<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Xa=class s extends vn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},jl=new R,ql=new R,md=new R,Yl=new Ii,ja=class extends Nt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(fr*e),a=t.getIndex(),o=t.getAttribute("position"),h=a?a.count:o.count,l=[0,0,0],c=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<h;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:m,b:v,c:g}=Yl;if(m.fromBufferAttribute(o,l[0]),v.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Yl.getNormal(md),u[0]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[1]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let x=(_+1)%3,y=u[_],S=u[x],M=Yl[c[_]],w=Yl[c[x]],D=`${y}_${S}`,C=`${S}_${y}`;C in d&&d[C]?(md.dot(d[C].normal)<=r&&(p.push(M.x,M.y,M.z),p.push(w.x,w.y,w.z)),d[C]=null):D in d||(d[D]={index0:l[_],index1:l[x],normal:md.clone()})}}for(let f in d)if(d[f]){let{index0:m,index1:v}=d[f];jl.fromBufferAttribute(o,m),ql.fromBufferAttribute(o,v),p.push(jl.x,jl.y,jl.z),p.push(ql.x,ql.y,ql.z)}this.setAttribute("position",new vt(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;a=e||t*i[r-1];let o,h=0,l=r-1;for(;h<=l;)if(n=Math.floor(h+(l-h)/2),o=i[n]-a,o<0)h=n+1;else{if(!(o>0)){l=n;break}l=n-1}if(n=l,i[n]===a)return n/(r-1);let c=i[n];return(n+(a-c)/(i[n+1]-c))/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),h=e||(a.isVector2?new rt:new R);return h.copy(o).sub(a).normalize(),h}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new R,n=[],r=[],a=[],o=new R,h=new Lt;for(let p=0;p<=t;p++){let f=p/t;n[p]=this.getTangentAt(f,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=l&&(l=c,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(It(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(h.makeRotationAxis(o,f))}a[p].crossVectors(n[p],r[p])}if(e===!0){let p=Math.acos(It(r[0].dot(r[t]),-1,1));p/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(h.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],r[f])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wr=class extends si{constructor(t=0,e=0,i=1,n=1,r=0,a=2*Math.PI,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(t,e=new rt){let i=e,n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(r=a?0:n),this.aClockwise!==!0||a||(r===n?r=-n:r-=n);let o=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=h-this.aX,p=l-this.aY;h=d*c-p*u+this.aX,l=d*u+p*c+this.aY}return i.set(h,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qa=class extends wr{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mp(){let s=0,t=0,e=0,i=0;function n(r,a,o,h){s=r,t=o,e=-3*r+3*a-2*o-h,i=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,l){n(a,o,l*(o-r),l*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,l,c,u){let d=(a-r)/l-(o-r)/(l+c)+(o-a)/c,p=(o-a)/c-(h-a)/(c+u)+(h-o)/u;d*=c,p*=c,n(a,o,d,p)},calc:function(r){let a=r*r;return s+t*r+e*a+i*(a*r)}}}var cf=new R,uf=new R,fd=new Mp,gd=new Mp,_d=new Mp,Er=class extends si{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new R){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o,h,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1),this.closed||l>0?o=n[(l-1)%r]:(uf.subVectors(n[0],n[1]).add(n[0]),o=uf);let u=n[l%r],d=n[(l+1)%r];if(this.closed||l+2<r?h=n[(l+2)%r]:(cf.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=cf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(h),p);m<1e-4&&(m=1),f<1e-4&&(f=m),v<1e-4&&(v=m),fd.initNonuniformCatmullRom(o.x,u.x,d.x,h.x,f,m,v),gd.initNonuniformCatmullRom(o.y,u.y,d.y,h.y,f,m,v),_d.initNonuniformCatmullRom(o.z,u.z,d.z,h.z,f,m,v)}else this.curveType==="catmullrom"&&(fd.initCatmullRom(o.x,u.x,d.x,h.x,this.tension),gd.initCatmullRom(o.y,u.y,d.y,h.y,this.tension),_d.initCatmullRom(o.z,u.z,d.z,h.z,this.tension));return i.set(fd.calc(c),gd.calc(c),_d.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new R().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function df(s,t,e,i,n){let r=.5*(i-t),a=.5*(n-e),o=s*s;return(2*e-2*i+r+a)*(s*o)+(-3*e+3*i-2*r-a)*o+r*s+e}function Ea(s,t,e,i){return(function(n,r){let a=1-n;return a*a*r})(s,t)+(function(n,r){return 2*(1-n)*n*r})(s,e)+(function(n,r){return n*n*r})(s,i)}function Aa(s,t,e,i,n){return(function(r,a){let o=1-r;return o*o*o*a})(s,t)+(function(r,a){let o=1-r;return 3*o*o*r*a})(s,e)+(function(r,a){return 3*(1-r)*r*r*a})(s,i)+(function(r,a){return r*r*r*a})(s,n)}var Ls=class extends si{constructor(t=new rt,e=new rt,i=new rt,n=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new rt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Aa(t,n.x,r.x,a.x,o.x),Aa(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends si{constructor(t=new R,e=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new R){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Aa(t,n.x,r.x,a.x,o.x),Aa(t,n.y,r.y,a.y,o.y),Aa(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ds=class extends si{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends si{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ns=class extends si{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ea(t,n.x,r.x,a.x),Ea(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Us=class extends si{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ea(t,n.x,r.x,a.x),Ea(t,n.y,r.y,a.y),Ea(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Os=class extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,h=n[a===0?a:a-1],l=n[a],c=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(df(o,h.x,l.x,c.x,u.x),df(o,h.y,l.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new rt().fromArray(n))}return this}},wh=Object.freeze({__proto__:null,ArcCurve:qa,CatmullRomCurve3:Er,CubicBezierCurve:Ls,CubicBezierCurve3:Ya,EllipseCurve:wr,LineCurve:Ds,LineCurve3:Za,QuadraticBezierCurve:Ns,QuadraticBezierCurve3:Us,SplineCurve:Os}),Ja=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],h=o.getLength(),l=h===0?0:1-a/h;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(o);for(let l=0;l<h.length;l++){let c=h[l];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new wh[n.type]().fromJSON(n))}return this}},Ar=class extends Ja{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ds(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Ns(this.currentPoint.clone(),new rt(t,e),new rt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Ls(this.currentPoint.clone(),new rt(t,e),new rt(i,n),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Os(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+o,e+h,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,h){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,i,n,r,a,o,h),this}absellipse(t,e,i,n,r,a,o,h){let l=new wr(t,e,i,n,r,a,o,h);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},en=class extends Ar{constructor(t){super(t),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Ar().fromJSON(n))}return this}};function B_(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=pf(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,h,l;if(i&&(r=(function(c,u,d,p){let f=[];for(let m=0,v=u.length;m<v;m++){let g=pf(c,u[m]*p,m<v-1?u[m+1]*p:c.length,p,!1);g===g.next&&(g.steiner=!0),f.push(j_(g))}f.sort(H_);for(let m=0;m<f.length;m++)d=W_(f[m],d);return d})(s,t,r,e)),s.length>80*e){o=s[0],h=s[1];let c=o,u=h;for(let d=e;d<n;d+=e){let p=s[d],f=s[d+1];p<o&&(o=p),f<h&&(h=f),p>c&&(c=p),f>u&&(u=f)}l=Math.max(c-o,u-h),l=l!==0?32767/l:0}return Ka(r,a,e,o,h,l,0),a}function pf(s,t,e,i,n){let r;if(n===(function(a,o,h,l){let c=0;for(let u=o,d=h-l;u<h;u+=l)c+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return c})(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=mf(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=mf(a/i|0,s[a],s[a+1],r);return r&&Fs(r,r.next)&&(Qa(r),r=r.next),r}function Cr(s,t){if(!s)return s;t||(t=s);let e,i=s;do if(e=!1,i.steiner||!Fs(i,i.next)&&de(i.prev,i,i.next)!==0)i=i.next;else{if(Qa(i),i=t=i.prev,i===i.next)break;e=!0}while(e||i!==t);return t}function Ka(s,t,e,i,n,r,a){if(!s)return;!a&&r&&(function(h,l,c,u){let d=h;do d.z===0&&(d.z=Rd(d.x,d.y,l,c,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==h);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let f,m=1;do{let v,g=p;p=null;let _=null;for(f=0;g;){f++;let x=g,y=0;for(let M=0;M<m&&(y++,x=x.nextZ,x);M++);let S=m;for(;y>0||S>0&&x;)y!==0&&(S===0||!x||g.z<=x.z)?(v=g,g=g.nextZ,y--):(v=x,x=x.nextZ,S--),_?_.nextZ=v:p=v,v.prevZ=_,_=v;g=x}_.nextZ=null,m*=2}while(f>1)})(d)})(s,i,n,r);let o=s;for(;s.prev!==s.next;){let h=s.prev,l=s.next;if(r?k_(s,i,n,r):z_(s))t.push(h.i,s.i,l.i),Qa(s),s=l.next,o=l.next;else if((s=l)===o){a?a===1?Ka(s=G_(Cr(s),t),t,e,i,n,r,2):a===2&&V_(s,t,e,i,n,r):Ka(Cr(s),t,e,i,n,r,1);break}}}function z_(s){let t=s.prev,e=s,i=s.next;if(de(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,h=e.y,l=i.y,c=Math.min(n,r,a),u=Math.min(o,h,l),d=Math.max(n,r,a),p=Math.max(o,h,l),f=i.next;for(;f!==t;){if(f.x>=c&&f.x<=d&&f.y>=u&&f.y<=p&&ba(n,o,r,h,a,l,f.x,f.y)&&de(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function k_(s,t,e,i){let n=s.prev,r=s,a=s.next;if(de(n,r,a)>=0)return!1;let o=n.x,h=r.x,l=a.x,c=n.y,u=r.y,d=a.y,p=Math.min(o,h,l),f=Math.min(c,u,d),m=Math.max(o,h,l),v=Math.max(c,u,d),g=Rd(p,f,t,e,i),_=Rd(m,v,t,e,i),x=s.prevZ,y=s.nextZ;for(;x&&x.z>=g&&y&&y.z<=_;){if(x.x>=p&&x.x<=m&&x.y>=f&&x.y<=v&&x!==n&&x!==a&&ba(o,c,h,u,l,d,x.x,x.y)&&de(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=m&&y.y>=f&&y.y<=v&&y!==n&&y!==a&&ba(o,c,h,u,l,d,y.x,y.y)&&de(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=m&&x.y>=f&&x.y<=v&&x!==n&&x!==a&&ba(o,c,h,u,l,d,x.x,x.y)&&de(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=m&&y.y>=f&&y.y<=v&&y!==n&&y!==a&&ba(o,c,h,u,l,d,y.x,y.y)&&de(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function G_(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Fs(i,n)&&Wg(i,e,e.next,n)&&$a(i,n)&&$a(n,i)&&(t.push(i.i,e.i,n.i),Qa(e),Qa(e.next),e=s=n),e=e.next}while(e!==s);return Cr(e)}function V_(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&q_(a,o)){let h=Xg(a,o);return a=Cr(a,a.next),h=Cr(h,h.next),Ka(a,t,e,i,n,r,0),void Ka(h,t,e,i,n,r,0)}o=o.next}a=a.next}while(a!==s)}function H_(s,t){let e=s.x-t.x;return e===0&&(e=s.y-t.y,e===0)&&(e=(s.next.y-s.y)/(s.next.x-s.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function W_(s,t){let e=(function(n,r){let a=r,o=n.x,h=n.y,l,c=-1/0;if(Fs(n,a))return a;do{if(Fs(n,a.next))return a.next;if(h<=a.y&&h>=a.next.y&&a.next.y!==a.y){let m=a.x+(h-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(m<=o&&m>c&&(c=m,l=a.x<a.next.x?a:a.next,m===o))return l}a=a.next}while(a!==r);if(!l)return null;let u=l,d=l.x,p=l.y,f=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&Hg(h<p?o:c,h,d,p,h<p?c:o,h,a.x,a.y)){let m=Math.abs(h-a.y)/(o-a.x);$a(a,n)&&(m<f||m===f&&(a.x>l.x||a.x===l.x&&X_(l,a)))&&(l=a,f=m)}a=a.next}while(a!==u);return l})(s,t);if(!e)return t;let i=Xg(e,s);return Cr(i,i.next),Cr(e,e.next)}function X_(s,t){return de(s.prev,s,t.prev)<0&&de(t.next,s,s.next)<0}function Rd(s,t,e,i,n){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-e)*n|0)|s<<8))|s<<4))|s<<2))|s<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-i)*n|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function j_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Hg(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function ba(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Hg(s,t,e,i,n,r,a,o)}function q_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!(function(e,i){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==i.i&&n.next.i!==i.i&&Wg(n,n.next,e,i))return!0;n=n.next}while(n!==e);return!1})(s,t)&&($a(s,t)&&$a(t,s)&&(function(e,i){let n=e,r=!1,a=(e.x+i.x)/2,o=(e.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r})(s,t)&&(de(s.prev,s,t.prev)||de(s,t.prev,t))||Fs(s,t)&&de(s.prev,s,s.next)>0&&de(t.prev,t,t.next)>0)}function de(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Fs(s,t){return s.x===t.x&&s.y===t.y}function Wg(s,t,e,i){let n=Jl(de(s,t,e)),r=Jl(de(s,t,i)),a=Jl(de(e,i,s)),o=Jl(de(e,i,t));return n!==r&&a!==o||!(n!==0||!Zl(s,e,t))||!(r!==0||!Zl(s,i,t))||!(a!==0||!Zl(e,s,i))||!(o!==0||!Zl(e,t,i))}function Zl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Jl(s){return s>0?1:s<0?-1:0}function $a(s,t){return de(s.prev,s,s.next)<0?de(s,t,s.next)>=0&&de(s,s.prev,t)>=0:de(s,t,s.prev)<0||de(s,s.next,t)<0}function Xg(s,t){let e=Pd(s.i,s.x,s.y),i=Pd(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function mf(s,t,e,i){let n=Pd(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Qa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Pd(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Id=class{static triangulate(t,e,i=2){return B_(t,e,i)}},vi=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return .5*i}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];ff(t),gf(i,t);let a=t.length;e.forEach(ff);for(let h=0;h<e.length;h++)n.push(a),a+=e[h].length,gf(i,e[h]);let o=Id.triangulate(i,n);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}};function ff(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function gf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var to=class s extends Nt{constructor(t=new en([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,h=t.length;o<h;o++)a(t[o]);function a(o){let h=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled===void 0||e.bevelEnabled,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Y_,x,y,S,M,w,D=!1;if(g){x=g.getSpacedPoints(c),D=!0,d=!1;let L=!!g.isCatmullRomCurve3&&g.closed;y=g.computeFrenetFrames(c,L),S=new R,M=new R,w=new R}d||(v=0,p=0,f=0,m=0);let C=o.extractPoints(l),I=C.shape,U=C.holes;if(!vi.isClockWise(I)){I=I.reverse();for(let L=0,z=U.length;L<z;L++){let b=U[L];vi.isClockWise(b)&&(U[L]=b.reverse())}}function O(L){let z=10000000000000001e-36,b=L[0];for(let F=1;F<=L.length;F++){let B=F%L.length,E=L[B],X=E.x-b.x,Z=E.y-b.y,$=X*X+Z*Z,lt=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(b.x),Math.abs(b.y));$<=z*lt*lt?(L.splice(B,1),F--):b=E}}O(I),U.forEach(O);let V=U.length,k=I;for(let L=0;L<V;L++){let z=U[L];I=I.concat(z)}function G(L,z,b){return z||Tt("ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(z,b)}let q=I.length;function N(L,z,b){let F,B,E,X=L.x-z.x,Z=L.y-z.y,$=b.x-L.x,lt=b.y-L.y,yt=X*X+Z*Z,et=X*lt-Z*$;if(Math.abs(et)>Number.EPSILON){let bt=Math.sqrt(yt),_t=Math.sqrt($*$+lt*lt),Mt=z.x-Z/bt,mt=z.y+X/bt,Ct=((b.x-lt/_t-Mt)*lt-(b.y+$/_t-mt)*$)/(X*lt-Z*$);F=Mt+X*Ct-L.x,B=mt+Z*Ct-L.y;let Xt=F*F+B*B;if(Xt<=2)return new rt(F,B);E=Math.sqrt(Xt/2)}else{let bt=!1;X>Number.EPSILON?$>Number.EPSILON&&(bt=!0):X<-Number.EPSILON?$<-Number.EPSILON&&(bt=!0):Math.sign(Z)===Math.sign(lt)&&(bt=!0),bt?(F=-Z,B=X,E=Math.sqrt(yt)):(F=X,B=Z,E=Math.sqrt(yt/2))}return new rt(F/E,B/E)}let H=[];for(let L=0,z=k.length,b=z-1,F=L+1;L<z;L++,b++,F++)b===z&&(b=0),F===z&&(F=0),H[L]=N(k[L],k[b],k[F]);let Y=[],K,ht,ct=H.concat();for(let L=0,z=V;L<z;L++){let b=U[L];K=[];for(let F=0,B=b.length,E=B-1,X=F+1;F<B;F++,E++,X++)E===B&&(E=0),X===B&&(X=0),K[F]=N(b[F],b[E],b[X]);Y.push(K),ct=ct.concat(K)}if(v===0)ht=vi.triangulateShape(k,U);else{let L=[],z=[];for(let b=0;b<v;b++){let F=b/v,B=p*Math.cos(F*Math.PI/2),E=f*Math.sin(F*Math.PI/2)+m;for(let X=0,Z=k.length;X<Z;X++){let $=G(k[X],H[X],E);pt($.x,$.y,-B),F===0&&L.push($)}for(let X=0,Z=V;X<Z;X++){let $=U[X];K=Y[X];let lt=[];for(let yt=0,et=$.length;yt<et;yt++){let bt=G($[yt],K[yt],E);pt(bt.x,bt.y,-B),F===0&&lt.push(bt)}F===0&&z.push(lt)}}ht=vi.triangulateShape(L,z)}let Q=ht.length,ot=f+m;for(let L=0;L<q;L++){let z=d?G(I[L],ct[L],ot):I[L];D?(M.copy(y.normals[0]).multiplyScalar(z.x),S.copy(y.binormals[0]).multiplyScalar(z.y),w.copy(x[0]).add(M).add(S),pt(w.x,w.y,w.z)):pt(z.x,z.y,0)}for(let L=1;L<=c;L++)for(let z=0;z<q;z++){let b=d?G(I[z],ct[z],ot):I[z];D?(M.copy(y.normals[L]).multiplyScalar(b.x),S.copy(y.binormals[L]).multiplyScalar(b.y),w.copy(x[L]).add(M).add(S),pt(w.x,w.y,w.z)):pt(b.x,b.y,u/c*L)}for(let L=v-1;L>=0;L--){let z=L/v,b=p*Math.cos(z*Math.PI/2),F=f*Math.sin(z*Math.PI/2)+m;for(let B=0,E=k.length;B<E;B++){let X=G(k[B],H[B],F);pt(X.x,X.y,u+b)}for(let B=0,E=U.length;B<E;B++){let X=U[B];K=Y[B];for(let Z=0,$=X.length;Z<$;Z++){let lt=G(X[Z],K[Z],F);D?pt(lt.x,lt.y+x[c-1].y,x[c-1].x+b):pt(lt.x,lt.y,u+b)}}}function at(L,z){let b=L.length;for(;--b>=0;){let F=b,B=b-1;B<0&&(B=L.length-1);for(let E=0,X=c+2*v;E<X;E++){let Z=q*E,$=q*(E+1);tt(z+F+Z,z+B+Z,z+B+$,z+F+$)}}}function pt(L,z,b){h.push(L),h.push(z),h.push(b)}function St(L,z,b){P(L),P(z),P(b);let F=n.length/3,B=_.generateTopUV(i,n,F-3,F-2,F-1);T(B[0]),T(B[1]),T(B[2])}function tt(L,z,b,F){P(L),P(z),P(F),P(z),P(b),P(F);let B=n.length/3,E=_.generateSideWallUV(i,n,B-6,B-3,B-2,B-1);T(E[0]),T(E[1]),T(E[3]),T(E[1]),T(E[2]),T(E[3])}function P(L){n.push(h[3*L+0]),n.push(h[3*L+1]),n.push(h[3*L+2])}function T(L){r.push(L.x),r.push(L.y)}(function(){let L=n.length/3;if(d){let z=0,b=q*z;for(let F=0;F<Q;F++){let B=ht[F];St(B[2]+b,B[1]+b,B[0]+b)}z=c+2*v,b=q*z;for(let F=0;F<Q;F++){let B=ht[F];St(B[0]+b,B[1]+b,B[2]+b)}}else{for(let z=0;z<Q;z++){let b=ht[z];St(b[2],b[1],b[0])}for(let z=0;z<Q;z++){let b=ht[z];St(b[0]+q*c,b[1]+q*c,b[2]+q*c)}}i.addGroup(L,n.length/3-L,0)})(),(function(){let L=n.length/3,z=0;at(k,z),z+=k.length;for(let b=0,F=U.length;b<F;b++){let B=U[b];at(B,z),z+=B.length}i.addGroup(L,n.length/3-L,1)})()}this.setAttribute("position",new vt(n,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,i,n){if(n.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let o=e[r];n.shapes.push(o.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new wh[n.type]().fromJSON(n)),new s(i,t.options)}},Y_={generateTopUV:function(s,t,e,i,n){let r=t[3*e],a=t[3*e+1],o=t[3*i],h=t[3*i+1],l=t[3*n],c=t[3*n+1];return[new rt(r,a),new rt(o,h),new rt(l,c)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[3*e],o=t[3*e+1],h=t[3*e+2],l=t[3*i],c=t[3*i+1],u=t[3*i+2],d=t[3*n],p=t[3*n+1],f=t[3*n+2],m=t[3*r],v=t[3*r+1],g=t[3*r+2];return Math.abs(o-c)<Math.abs(a-l)?[new rt(a,1-h),new rt(l,1-u),new rt(d,1-f),new rt(m,1-g)]:[new rt(o,1-h),new rt(c,1-u),new rt(p,1-f),new rt(v,1-g)]}},eo=class s extends vn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},io=class s extends Nt{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=It(n,0,2*Math.PI);let r=[],a=[],o=[],h=[],l=[],c=1/e,u=new R,d=new rt,p=new R,f=new R,m=new R,v=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=1*g,p.y=-v,p.z=0*g,m.copy(p),p.normalize(),h.push(p.x,p.y,p.z);break;case t.length-1:h.push(m.x,m.y,m.z);break;default:v=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=1*g,p.y=-v,p.z=0*g,f.copy(p),p.x+=m.x,p.y+=m.y,p.z+=m.z,p.normalize(),h.push(p.x,p.y,p.z),m.copy(f)}for(let _=0;_<=e;_++){let x=i+_*c*n,y=Math.sin(x),S=Math.cos(x);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*y,u.y=t[M].y,u.z=t[M].x*S,a.push(u.x,u.y,u.z),d.x=_/e,d.y=M/(t.length-1),o.push(d.x,d.y);let w=h[3*M+0]*y,D=h[3*M+1],C=h[3*M+0]*S;l.push(w,D,C)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let y=x+_*t.length,S=y,M=y+t.length,w=y+t.length+1,D=y+1;r.push(S,M,D),r.push(w,D,M)}this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("uv",new vt(o,2)),this.setAttribute("normal",new vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Bs=class s extends vn{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Rr=class s extends Nt{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),h=Math.floor(n),l=o+1,c=h+1,u=t/o,d=e/h,p=[],f=[],m=[],v=[];for(let g=0;g<c;g++){let _=g*d-a;for(let x=0;x<l;x++){let y=x*u-r;f.push(y,-_,0),m.push(0,0,1),v.push(x/o),v.push(1-g/h)}}for(let g=0;g<h;g++)for(let _=0;_<o;_++){let x=_+l*g,y=_+l*(g+1),S=_+1+l*(g+1),M=_+1+l*g;p.push(x,y,M),p.push(y,S,M)}this.setIndex(p),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(m,3)),this.setAttribute("uv",new vt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},no=class s extends Nt{constructor(t=.5,e=1,i=32,n=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i);let o=[],h=[],l=[],c=[],u=t,d=(e-t)/(n=Math.max(1,n)),p=new R,f=new rt;for(let m=0;m<=n;m++){for(let v=0;v<=i;v++){let g=r+v/i*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),h.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,c.push(f.x,f.y)}u+=d}for(let m=0;m<n;m++){let v=m*(i+1);for(let g=0;g<i;g++){let _=g+v,x=_,y=_+i+1,S=_+i+2,M=_+1;o.push(x,y,M),o.push(y,S,M)}}this.setIndex(o),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ro=class s extends Nt{constructor(t=new en([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,h=0;if(Array.isArray(t)===!1)l(t);else for(let c=0;c<t.length;c++)l(t[c]),this.addGroup(o,h,c),o+=h,h=0;function l(c){let u=n.length/3,d=c.extractPoints(e),p=d.shape,f=d.holes;vi.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,g=f.length;v<g;v++){let _=f[v];vi.isClockWise(_)===!0&&(f[v]=_.reverse())}let m=vi.triangulateShape(p,f);for(let v=0,g=f.length;v<g;v++){let _=f[v];p=p.concat(_)}for(let v=0,g=p.length;v<g;v++){let _=p[v];n.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let v=0,g=m.length;v<g;v++){let _=m[v],x=_[0]+u,y=_[1]+u,S=_[2]+u;i.push(x,y,S),h+=3}}this.setIndex(i),this.setAttribute("position",new vt(n,3)),this.setAttribute("normal",new vt(r,3)),this.setAttribute("uv",new vt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,i){if(i.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let a=e[n];i.shapes.push(a.uuid)}else i.shapes.push(e.uuid);return i})(this.parameters.shapes,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}},zs=class s extends Nt{constructor(t=1,e=32,i=16,n=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(a+o,Math.PI),l=0,c=[],u=new R,d=new R,p=[],f=[],m=[],v=[];for(let g=0;g<=i;g++){let _=[],x=g/i,y=0;g===0&&a===0?y=.5/e:g===i&&h===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let M=S/e;u.x=-t*Math.cos(n+M*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(n+M*r)*Math.sin(a+x*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),v.push(M+y,1-x),_.push(l++)}c.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let x=c[g][_+1],y=c[g][_],S=c[g+1][_],M=c[g+1][_+1];(g!==0||a>0)&&p.push(x,y,M),(g!==i-1||h<Math.PI)&&p.push(y,S,M)}this.setIndex(p),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(m,3)),this.setAttribute("uv",new vt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},so=class s extends vn{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ao=class s extends Nt{constructor(t=1,e=.4,i=12,n=48,r=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let h=[],l=[],c=[],u=[],d=new R,p=new R,f=new R;for(let m=0;m<=i;m++){let v=a+m/i*o;for(let g=0;g<=n;g++){let _=g/n*r;p.x=(t+e*Math.cos(v))*Math.cos(_),p.y=(t+e*Math.cos(v))*Math.sin(_),p.z=e*Math.sin(v),l.push(p.x,p.y,p.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),f.subVectors(p,d).normalize(),c.push(f.x,f.y,f.z),u.push(g/n),u.push(m/i)}}for(let m=1;m<=i;m++)for(let v=1;v<=n;v++){let g=(n+1)*m+v-1,_=(n+1)*(m-1)+v-1,x=(n+1)*(m-1)+v,y=(n+1)*m+v;h.push(g,_,y),h.push(_,x,y)}this.setIndex(h),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},oo=class s extends Nt{constructor(t=1,e=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],h=[],l=[],c=[],u=new R,d=new R,p=new R,f=new R,m=new R,v=new R,g=new R;for(let x=0;x<=i;++x){let y=x/i*r*Math.PI*2;_(y,r,a,t,p),_(y+.01,r,a,t,f),v.subVectors(f,p),g.addVectors(f,p),m.crossVectors(v,g),g.crossVectors(m,v),m.normalize(),g.normalize();for(let S=0;S<=n;++S){let M=S/n*Math.PI*2,w=-e*Math.cos(M),D=e*Math.sin(M);u.x=p.x+(w*g.x+D*m.x),u.y=p.y+(w*g.y+D*m.y),u.z=p.z+(w*g.z+D*m.z),h.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),c.push(x/i),c.push(S/n)}}for(let x=1;x<=i;x++)for(let y=1;y<=n;y++){let S=(n+1)*(x-1)+(y-1),M=(n+1)*x+(y-1),w=(n+1)*x+y,D=(n+1)*(x-1)+y;o.push(S,M,D),o.push(M,w,D)}function _(x,y,S,M,w){let D=Math.cos(x),C=Math.sin(x),I=S/y*x,U=Math.cos(I);w.x=M*(2+U)*.5*D,w.y=M*(2+U)*C*.5,w.z=M*Math.sin(I)*.5}this.setIndex(o),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Pr=class s extends Nt{constructor(t=new Us(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,h=new R,l=new rt,c=new R,u=[],d=[],p=[],f=[];function m(v){c=t.getPointAt(v/e,c);let g=a.normals[v],_=a.binormals[v];for(let x=0;x<=n;x++){let y=x/n*Math.PI*2,S=Math.sin(y),M=-Math.cos(y);h.x=M*g.x+S*_.x,h.y=M*g.y+S*_.y,h.z=M*g.z+S*_.z,h.normalize(),d.push(h.x,h.y,h.z),o.x=c.x+i*h.x,o.y=c.y+i*h.y,o.z=c.z+i*h.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let g=0;g<=n;g++)l.x=v/e,l.y=g/n,p.push(l.x,l.y)})(),(function(){for(let v=1;v<=e;v++)for(let g=1;g<=n;g++){let _=(n+1)*(v-1)+(g-1),x=(n+1)*v+(g-1),y=(n+1)*v+g,S=(n+1)*(v-1)+g;f.push(_,x,S),f.push(x,y,S)}})()})(),this.setIndex(f),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new wh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},lo=class extends Nt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,n=new R,r=new R;if(t.index!==null){let a=t.attributes.position,o=t.index,h=t.groups;h.length===0&&(h=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,c=h.length;l<c;++l){let u=h[l],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let m=0;m<3;m++){let v=o.getX(p+m),g=o.getX(p+(m+1)%3);n.fromBufferAttribute(a,v),r.fromBufferAttribute(a,g),_f(n,r,i)===!0&&(e.push(n.x,n.y,n.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,h=a.count/3;o<h;o++)for(let l=0;l<3;l++){let c=3*o+l,u=3*o+(l+1)%3;n.fromBufferAttribute(a,c),r.fromBufferAttribute(a,u),_f(n,r,i)===!0&&(e.push(n.x,n.y,n.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new vt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function _f(s,t,e){let i=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,n=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(i)!==!0&&e.has(n)!==!0&&(e.add(i),e.add(n),!0)}var vf=Object.freeze({__proto__:null,BoxGeometry:rn,CapsuleGeometry:Ha,CircleGeometry:Wa,ConeGeometry:Is,CylinderGeometry:Ps,DodecahedronGeometry:Xa,EdgesGeometry:ja,ExtrudeGeometry:to,IcosahedronGeometry:eo,LatheGeometry:io,OctahedronGeometry:Bs,PlaneGeometry:Rr,PolyhedronGeometry:vn,RingGeometry:no,ShapeGeometry:ro,SphereGeometry:zs,TetrahedronGeometry:so,TorusGeometry:ao,TorusKnotGeometry:oo,TubeGeometry:Pr,WireframeGeometry:lo}),ho=class extends Ce{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new gt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Gr(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(xf(n))n.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(xf(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function qe(s){let t={};for(let e=0;e<s.length;e++){let i=Gr(s[e]);for(let n in i)t[n]=i[n]}return t}function xf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Sp(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var bp={clone:Gr,merge:qe},ti=class extends Ce{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=(function(e){let i=[];for(let n=0;n<e.length;n++)i.push(e[n].clone());return i})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ks=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xn=class extends Ce{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ir=class extends xn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},co=class extends Ce{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new gt(16777215),this.specular=new gt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uo=class extends Ce{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new gt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},po=class extends Ce{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Lr=class extends Ce{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gs=class extends Ce{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vs=class extends Ce{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},mo=class extends Ce{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new gt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},fo=class extends De{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function mr(s,t){return s&&s.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s):s}function jg(s){let t=s.length,e=new Array(t);for(let i=0;i!==t;++i)e[i]=i;return e.sort(function(i,n){return s[i]-s[n]}),e}function Ld(s,t,e){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=e[r]*t;for(let h=0;h!==t;++h)n[a++]=s[o+h]}return n}function Tp(s,t,e,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(t.push(r.time),e.push(a)),r=s[n++];while(r!==void 0)}var Eh=class{static convertArray(t,e){return mr(t,e)}static isTypedArray(t){return Ug(t)}static getKeyframeOrder(t){return jg(t)}static sortedArray(t,e,i){return Ld(t,e,i)}static flattenJSON(t,e,i,n){Tp(t,e,i,n)}static subclip(t,e,i,n,r=30){return(function(a,o,h,l,c=30){let u=a.clone();u.name=o;let d=[];for(let f=0;f<u.tracks.length;++f){let m=u.tracks[f],v=m.getValueSize(),g=[],_=[];for(let x=0;x<m.times.length;++x){let y=m.times[x]*c;if(!(y<h||y>=l)){g.push(m.times[x]);for(let S=0;S<v;++S)_.push(m.values[x*v+S])}}g.length!==0&&(m.times=mr(g,m.times.constructor),m.values=mr(_,m.values.constructor),d.push(m))}u.tracks=d;let p=1/0;for(let f=0;f<u.tracks.length;++f)p>u.tracks[f].times[0]&&(p=u.tracks[f].times[0]);for(let f=0;f<u.tracks.length;++f)u.tracks[f].shift(-1*p);return u.resetDuration(),u})(t,e,i,n,r)}static makeClipAdditive(t,e=0,i=t,n=30){return(function(r,a=0,o=r,h=30){h<=0&&(h=30);let l=o.tracks.length,c=a/h;for(let u=0;u<l;++u){let d=o.tracks[u],p=d.ValueTypeName;if(p==="bool"||p==="string")continue;let f=r.tracks.find(function(M){return M.name===d.name&&M.ValueTypeName===p});if(f===void 0)continue;let m=0,v=d.getValueSize();d.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(m=v/3);let g=0,_=f.getValueSize();f.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(g=_/3);let x=d.times.length-1,y;if(c<=d.times[0]){let M=m,w=v-m;y=d.values.slice(M,w)}else if(c>=d.times[x]){let M=x*v+m,w=M+v-m;y=d.values.slice(M,w)}else{let M=d.createInterpolant(),w=m,D=v-m;M.evaluate(c),y=M.resultBuffer.slice(w,D)}p==="quaternion"&&new _e().fromArray(y).normalize().conjugate().toArray(y);let S=f.times.length;for(let M=0;M<S;++M){let w=M*_+g;if(p==="quaternion")_e.multiplyQuaternionsFlat(f.values,w,y,0,f.values,w);else{let D=_-2*g;for(let C=0;C<D;++C)f.values[w+C]-=y[C]}}}return r.blendMode=mu,r})(t,e,i,n)}},yn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];t:{e:{let a;i:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break e}a=e.length;break i}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(n=r,r=e[--i-1],t>=r)break e}a=i,i=0;break i}break t}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},go=class extends yn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Un,endingEnd:Un}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],h=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case On:r=t,o=2*e-i;break;case _s:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case On:a=t,h=2*i-e;break;case _s:a=1,h=i+n[1]-n[0];break;default:a=t-1,h=e}let l=.5*(i-e),c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(h-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-e)/(n-e),m=f*f,v=m*f,g=-d*v+2*d*m-d*f,_=(1+d)*v+(-1.5-2*d)*m+(-.5+d)*f+1,x=(-1-p)*v+(1.5+p)*m+.5*f,y=p*v-p*m;for(let S=0;S!==o;++S)r[S]=g*a[c+S]+_*a[l+S]+x*a[h+S]+y*a[u+S];return r}},Hs=class extends yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[h+d]*c;return r}},_o=class extends yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},vo=class extends yn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this.settings||this.DefaultSettings_,u=c.inTangents,d=c.outTangents;if(!u||!d){let m=(i-e)/(n-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*v+a[h+g]*m;return r}let p=2*o,f=t-1;for(let m=0;m!==o;++m){let v=a[l+m],g=a[h+m],_=f*p+2*m,x=d[_],y=d[_+1],S=t*p+2*m,M=u[S],w=u[S+1],D,C,I,U,O,V=(i-e)/(n-e);for(let k=0;k<8;k++){D=V*V,C=D*V,I=1-V,U=I*I,O=U*I;let G=O*e+3*U*V*x+3*I*D*M+C*n-i;if(Math.abs(G)<1e-10)break;let q=3*U*(x-e)+6*I*V*(M-x)+3*D*(n-M);if(Math.abs(q)<1e-10)break;V-=G/q,V=Math.max(0,Math.min(1,V))}r[m]=O*v+3*U*V*y+3*I*D*w+C*g}return r}},$e=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case gs:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break;case oh:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return ut("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Tt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Tt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){Tt("KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){Tt("KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(n!==void 0&&Ug(n))for(let o=0,h=n.length;o!==h;++o){let l=n[o];if(isNaN(l)){Tt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ta,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,l=t[o];if(l!==t[o+1]&&(o!==1||l!==t[0]))if(n)h=!0;else{let c=o*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let f=e[c+p];if(f!==e[u+p]||f!==e[d+p]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let c=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[c+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,h=a*i,l=0;l!==i;++l)e[h+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};$e.prototype.ValueTypeName="",$e.prototype.TimeBufferType=Float32Array,$e.prototype.ValueBufferType=Float32Array,$e.prototype.DefaultInterpolation=Ca;var Qi=class extends $e{constructor(t,e,i){super(t,e,i)}};Qi.prototype.ValueTypeName="bool",Qi.prototype.ValueBufferType=Array,Qi.prototype.DefaultInterpolation=gs,Qi.prototype.InterpolantFactoryMethodLinear=void 0,Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends $e{constructor(t,e,i,n){super(t,e,i,n)}};Ws.prototype.ValueTypeName="color";var Vn=class extends $e{constructor(t,e,i,n){super(t,e,i,n)}};Vn.prototype.ValueTypeName="number";var xo=class extends yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(i-e)/(n-e),l=t*o;for(let c=l+o;l!==c;l+=4)_e.slerpFlat(r,0,a,l-o,a,l,h);return r}},Hn=class extends $e{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}};Hn.prototype.ValueTypeName="quaternion",Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var tn=class extends $e{constructor(t,e,i){super(t,e,i)}};tn.prototype.ValueTypeName="string",tn.prototype.ValueBufferType=Array,tn.prototype.DefaultInterpolation=gs,tn.prototype.InterpolantFactoryMethodLinear=void 0,tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends $e{constructor(t,e,i,n){super(t,e,i,n)}};Wn.prototype.ValueTypeName="vector";var Xn=class{constructor(t="",e=-1,i=[],n=2500){this.name=t,this.tracks=i,this.duration=e,this.blendMode=n,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],i=t.tracks,n=1/(t.fps||1);for(let a=0,o=i.length;a!==o;++a)e.push(Z_(i[a]).scale(n));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],i=t.tracks,n={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=i.length;r!==a;++r)e.push($e.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(t,e,i,n){let r=e.length,a=[];for(let o=0;o<r;o++){let h=[],l=[];h.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let c=jg(h);h=Ld(h,1,c),l=Ld(l,1,c),n||h[0]!==0||(h.push(r),l.push(l[0])),a.push(new Vn(".morphTargetInfluences["+e[o].name+"]",h,l).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){let n=t;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===e)return i[n];return null}static CreateClipsFromMorphTargetSequences(t,e,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,h=t.length;o<h;o++){let l=t[o],c=l.name.match(r);if(c&&c.length>1){let u=c[1],d=n[u];d||(n[u]=d=[]),d.push(l)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],e,i));return a}static parseAnimation(t,e){if(ut("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return Tt("AnimationClip: No animation in JSONLoader data."),null;let i=function(c,u,d,p,f){if(d.length!==0){let m=[],v=[];Tp(d,m,v,p),m.length!==0&&f.push(new c(u,m,v))}},n=[],r=t.name||"default",a=t.fps||30,o=t.blendMode,h=t.length||-1,l=t.hierarchy||[];for(let c=0;c<l.length;c++){let u=l[c].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let m=[],v=[];for(let g=0;g!==u[p].morphTargets.length;++g){let _=u[p];m.push(_.time),v.push(_.morphTarget===f?1:0)}n.push(new Vn(".morphTargetInfluence["+f+"]",m,v))}h=d.length*a}else{let d=".bones["+e[c].name+"]";i(Wn,d+".position",u,"pos",n),i(Hn,d+".quaternion",u,"rot",n),i(Wn,d+".scale",u,"scl",n)}}return n.length===0?null:new this(r,h,n,o)}resetDuration(){let t=0;for(let e=0,i=this.tracks.length;e!==i;++e){let n=this.tracks[e];t=Math.max(t,n.times[n.times.length-1])}return this.duration=t,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Z_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=(function(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vn;case"vector":case"vector2":case"vector3":case"vector4":return Wn;case"color":return Ws;case"quaternion":return Hn;case"bool":case"boolean":return Qi;case"string":return tn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)})(s.type);if(s.times===void 0){let e=[],i=[];Tp(s.keys,e,i,"value"),s.times=e,s.values=i}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var Ni={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(yf(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!yf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function yf(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Xs=class{constructor(t,e,i){let n=this,r,a=!1,o=0,h=0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){h++,a===!1&&n.onStart!==void 0&&n.onStart(c,o,h),a=!0},this.itemEnd=function(c){o++,n.onProgress!==void 0&&n.onProgress(c,o,h),o===h&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return r?r(c):c},this.setURLModifier=function(c){return r=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wp=new Xs,Fe=class{constructor(t){this.manager=t!==void 0?t:wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Fe.DEFAULT_MATERIAL_NAME="__DEFAULT";var pn={},Dd=class extends Error{constructor(t,e){super(t),this.response=e}},yi=class extends Fe{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ni.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),void setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);if(pn[t]!==void 0)return void pn[t].push({onLoad:e,onProgress:i,onError:n});pn[t]=[],pn[t].push({onLoad:e,onProgress:i,onError:n});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,h=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ut("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=pn[t],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,m=0,v=new ReadableStream({start(g){(function _(){u.read().then(({done:x,value:y})=>{if(x)g.close();else{m+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:f,loaded:m,total:p});for(let M=0,w=c.length;M<w;M++){let D=c[M];D.onProgress&&D.onProgress(S)}g.enqueue(y),_()}},x=>{g.error(x)})})()}});return new Response(v)}throw new Dd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(h){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return l.json();default:if(o==="")return l.text();{let c=/charset="?([^;"\s]*)"?/i.exec(o),u=c&&c[1]?c[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Ni.add(`file:${t}`,l);let c=pn[t];delete pn[t];for(let u=0,d=c.length;u<d;u++){let p=c[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let c=pn[t];if(c===void 0)throw this.manager.itemError(t),l;delete pn[t];for(let u=0,d=c.length;u<d;u++){let p=c[u];p.onError&&p.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ah=class extends Fe{constructor(t){super(t)}load(t,e,i,n){let r=this,a=new yi(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(h){n?n(h):Tt(h),r.manager.itemError(t)}},i,n)}parse(t){let e=[];for(let i=0;i<t.length;i++){let n=Xn.parse(t[i]);e.push(n)}return e}},Ch=class extends Fe{constructor(t){super(t)}load(t,e,i,n){let r=this,a=[],o=new Tr,h=new yi(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(r.withCredentials);let l=0;function c(u){h.load(t[u],function(d){let p=r.parse(d,!0);a[u]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},l+=1,l===6&&(p.mipmapCount===1&&(o.minFilter=ae),o.image=a,o.format=p.format,o.needsUpdate=!0,e&&e(o))},i,n)}if(Array.isArray(t))for(let u=0,d=t.length;u<d;++u)c(u);else h.load(t,function(u){let d=r.parse(u,!0);if(d.isCubemap){let p=d.mipmaps.length/d.mipmapCount;for(let f=0;f<p;f++){a[f]={mipmaps:[]};for(let m=0;m<d.mipmapCount;m++)a[f].mipmaps.push(d.mipmaps[f*d.mipmapCount+m]),a[f].format=d.format,a[f].width=d.width,a[f].height=d.height}o.image=a}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=ae),o.format=d.format,o.needsUpdate=!0,e&&e(o)},i,n);return o}},hs=new WeakMap,jn=class extends Fe{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ni.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=hs.get(a);u===void 0&&(u=[],hs.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Ms("img");function h(){c(),e&&e(this);let u=hs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}hs.delete(this),r.manager.itemEnd(t)}function l(u){c(),n&&n(u),Ni.remove(`image:${t}`);let d=hs.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}hs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",h,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",h,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ni.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}},Rh=class extends Fe{constructor(t){super(t)}load(t,e,i,n){let r=new Gn;r.colorSpace=Oe;let a=new jn(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function h(l){a.load(t[l],function(c){r.images[l]=c,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,n)}for(let l=0;l<t.length;++l)h(l);return r}},Ph=class extends Fe{constructor(t){super(t)}load(t,e,i,n){let r=this,a=new He,o=new yi(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(h){let l;try{l=r.parse(h)}catch(c){return void(n!==void 0?n(c):Tt(c))}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:di,a.wrapT=l.wrapT!==void 0?l.wrapT:di,a.magFilter=l.magFilter!==void 0?l.magFilter:ae,a.minFilter=l.minFilter!==void 0?l.minFilter:ae,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=Si),l.mipmapCount===1&&(a.minFilter=ae),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,e&&e(a,l)},i,n),a}},Ih=class extends Fe{constructor(t){super(t)}load(t,e,i,n){let r=new me,a=new jn(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},zi=class extends Zt{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},yo=class extends zi{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},vd=new Lt,Mf=new R,Sf=new R,Mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _n,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Mf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mf),Sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sf),e.updateMatrixWorld(),vd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Bn||e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Kl=new R,$l=new _e,$i=new R,Dr=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Kl,$l,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,$l,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Kl,$l,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,$l,$i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ln=new R,bf=new rt,Tf=new rt,Se=class extends Dr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*gr*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*fr*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*gr*Math.atan(Math.tan(.5*fr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,bf,Tf),e.subVectors(Tf,bf)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*fr*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/h,e-=a.offsetY*i/l,n*=a.width/h,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Nd=class extends Mo{constructor(){super(new Se(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=2*gr*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;i===e.fov&&n===e.aspect&&r===e.far||(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},So=class extends zi{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Nd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Ud=class extends Mo{constructor(){super(new Se(90,1,.5,500)),this.isPointLightShadow=!0}},Nr=class extends zi{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ud}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},qn=class extends Dr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,h=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Od=class extends Mo{constructor(){super(new qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bo=class extends zi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Od}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},To=class extends zi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},wo=class extends zi{constructor(t,e,i=10,n=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=n}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},js=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new R)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let i=t.x,n=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*n),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*i),e.addScaledVector(a[4],i*n*1.092548),e.addScaledVector(a[5],n*r*1.092548),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],i*r*1.092548),e.addScaledVector(a[8],.546274*(i*i-n*n)),e}getIrradianceAt(t,e){let i=t.x,n=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],1.023328*n),e.addScaledVector(a[2],1.023328*r),e.addScaledVector(a[3],1.023328*i),e.addScaledVector(a[4],.858086*i*n),e.addScaledVector(a[5],.858086*n*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],.858086*i*r),e.addScaledVector(a[8],.429043*(i*i-n*n)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(t.coefficients[i],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let i=0;i<9;i++)this.coefficients[i].lerp(t.coefficients[i],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let i=this.coefficients;for(let n=0;n<9;n++)i[n].fromArray(t,e+3*n);return this}toArray(t=[],e=0){let i=this.coefficients;for(let n=0;n<9;n++)i[n].toArray(t,e+3*n);return t}static getBasisAt(t,e){let i=t.x,n=t.y,r=t.z;e[0]=.282095,e[1]=.488603*n,e[2]=.488603*r,e[3]=.488603*i,e[4]=1.092548*i*n,e[5]=1.092548*n*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*i*r,e[8]=.546274*(i*i-n*n)}},Eo=class extends zi{constructor(t=new js,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Ao=class s extends Fe{constructor(t){super(t),this.textures={}}load(t,e,i,n){let r=this,a=new yi(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(h){n?n(h):Tt(h),r.manager.itemError(t)}},i,n)}parse(t){let e=this.textures;function i(r){return e[r]===void 0&&ut("MaterialLoader: Undefined texture",r),e[r]}let n=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(n.uuid=t.uuid),t.name!==void 0&&(n.name=t.name),t.color!==void 0&&n.color!==void 0&&n.color.setHex(t.color),t.roughness!==void 0&&(n.roughness=t.roughness),t.metalness!==void 0&&(n.metalness=t.metalness),t.sheen!==void 0&&(n.sheen=t.sheen),t.sheenColor!==void 0&&(n.sheenColor=new gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(n.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&n.emissive!==void 0&&n.emissive.setHex(t.emissive),t.specular!==void 0&&n.specular!==void 0&&n.specular.setHex(t.specular),t.specularIntensity!==void 0&&(n.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&n.specularColor!==void 0&&n.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(n.shininess=t.shininess),t.clearcoat!==void 0&&(n.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(n.dispersion=t.dispersion),t.iridescence!==void 0&&(n.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(n.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(n.transmission=t.transmission),t.thickness!==void 0&&(n.thickness=t.thickness),t.attenuationDistance!==void 0&&(n.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&n.attenuationColor!==void 0&&n.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(n.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(n.fog=t.fog),t.flatShading!==void 0&&(n.flatShading=t.flatShading),t.blending!==void 0&&(n.blending=t.blending),t.combine!==void 0&&(n.combine=t.combine),t.side!==void 0&&(n.side=t.side),t.shadowSide!==void 0&&(n.shadowSide=t.shadowSide),t.opacity!==void 0&&(n.opacity=t.opacity),t.transparent!==void 0&&(n.transparent=t.transparent),t.alphaTest!==void 0&&(n.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(n.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(n.depthFunc=t.depthFunc),t.depthTest!==void 0&&(n.depthTest=t.depthTest),t.depthWrite!==void 0&&(n.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(n.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(n.blendSrc=t.blendSrc),t.blendDst!==void 0&&(n.blendDst=t.blendDst),t.blendEquation!==void 0&&(n.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(n.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(n.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(n.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&n.blendColor!==void 0&&n.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(n.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(n.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(n.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(n.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(n.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(n.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(n.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(n.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(n.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(n.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(n.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(n.rotation=t.rotation),t.linewidth!==void 0&&(n.linewidth=t.linewidth),t.dashSize!==void 0&&(n.dashSize=t.dashSize),t.gapSize!==void 0&&(n.gapSize=t.gapSize),t.scale!==void 0&&(n.scale=t.scale),t.polygonOffset!==void 0&&(n.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(n.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(n.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(n.dithering=t.dithering),t.alphaToCoverage!==void 0&&(n.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(n.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(n.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(n.allowOverride=t.allowOverride),t.visible!==void 0&&(n.visible=t.visible),t.toneMapped!==void 0&&(n.toneMapped=t.toneMapped),t.userData!==void 0&&(n.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?n.vertexColors=t.vertexColors>0:n.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let r in t.uniforms){let a=t.uniforms[r];switch(n.uniforms[r]={},a.type){case"t":n.uniforms[r].value=i(a.value);break;case"c":n.uniforms[r].value=new gt().setHex(a.value);break;case"v2":n.uniforms[r].value=new rt().fromArray(a.value);break;case"v3":n.uniforms[r].value=new R().fromArray(a.value);break;case"v4":n.uniforms[r].value=new ne().fromArray(a.value);break;case"m3":n.uniforms[r].value=new Bt().fromArray(a.value);break;case"m4":n.uniforms[r].value=new Lt().fromArray(a.value);break;default:n.uniforms[r].value=a.value}}if(t.defines!==void 0&&(n.defines=t.defines),t.vertexShader!==void 0&&(n.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(n.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(n.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)n.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(n.lights=t.lights),t.clipping!==void 0&&(n.clipping=t.clipping),t.size!==void 0&&(n.size=t.size),t.sizeAttenuation!==void 0&&(n.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(n.map=i(t.map)),t.matcap!==void 0&&(n.matcap=i(t.matcap)),t.alphaMap!==void 0&&(n.alphaMap=i(t.alphaMap)),t.bumpMap!==void 0&&(n.bumpMap=i(t.bumpMap)),t.bumpScale!==void 0&&(n.bumpScale=t.bumpScale),t.normalMap!==void 0&&(n.normalMap=i(t.normalMap)),t.normalMapType!==void 0&&(n.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),n.normalScale=new rt().fromArray(r)}return t.displacementMap!==void 0&&(n.displacementMap=i(t.displacementMap)),t.displacementScale!==void 0&&(n.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(n.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(n.roughnessMap=i(t.roughnessMap)),t.metalnessMap!==void 0&&(n.metalnessMap=i(t.metalnessMap)),t.emissiveMap!==void 0&&(n.emissiveMap=i(t.emissiveMap)),t.emissiveIntensity!==void 0&&(n.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(n.specularMap=i(t.specularMap)),t.specularIntensityMap!==void 0&&(n.specularIntensityMap=i(t.specularIntensityMap)),t.specularColorMap!==void 0&&(n.specularColorMap=i(t.specularColorMap)),t.envMap!==void 0&&(n.envMap=i(t.envMap)),t.envMapRotation!==void 0&&n.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(n.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(n.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(n.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(n.lightMap=i(t.lightMap)),t.lightMapIntensity!==void 0&&(n.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(n.aoMap=i(t.aoMap)),t.aoMapIntensity!==void 0&&(n.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(n.gradientMap=i(t.gradientMap)),t.clearcoatMap!==void 0&&(n.clearcoatMap=i(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(n.clearcoatRoughnessMap=i(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(n.clearcoatNormalMap=i(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(n.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(n.iridescenceMap=i(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(n.iridescenceThicknessMap=i(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(n.transmissionMap=i(t.transmissionMap)),t.thicknessMap!==void 0&&(n.thicknessMap=i(t.thicknessMap)),t.anisotropyMap!==void 0&&(n.anisotropyMap=i(t.anisotropyMap)),t.sheenColorMap!==void 0&&(n.sheenColorMap=i(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(n.sheenRoughnessMap=i(t.sheenRoughnessMap)),n}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){return new{ShadowMaterial:ho,SpriteMaterial:Es,RawShaderMaterial:ks,ShaderMaterial:ti,PointsMaterial:Cs,MeshPhysicalMaterial:Ir,MeshStandardMaterial:xn,MeshPhongMaterial:co,MeshToonMaterial:uo,MeshNormalMaterial:po,MeshLambertMaterial:Lr,MeshDepthMaterial:Gs,MeshDistanceMaterial:Vs,MeshBasicMaterial:Fi,MeshMatcapMaterial:mo,LineDashedMaterial:fo,LineBasicMaterial:De,Material:Ce}[t]}},qs=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Co=class extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ro=class extends Fe{constructor(t){super(t)}load(t,e,i,n){let r=this,a=new yi(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(h){n?n(h):Tt(h),r.manager.itemError(t)}},i,n)}parse(t){let e={},i={};function n(u,d){if(e[d]!==void 0)return e[d];let p=u.interleavedBuffers[d],f=(function(g,_){if(i[_]!==void 0)return i[_];let x=g.arrayBuffers,y=x[_],S=new Uint32Array(y).buffer;return i[_]=S,S})(u,p.buffer),m=ps(p.type,f),v=new Sr(m,p.stride);return v.uuid=p.uuid,e[d]=v,v}let r=t.isInstancedBufferGeometry?new Co:new Nt,a=t.data.index;if(a!==void 0){let u=ps(a.type,a.array);r.setIndex(new te(u,1))}let o=t.data.attributes;for(let u in o){let d=o[u],p;if(d.isInterleavedBufferAttribute){let f=n(t.data,d.data);p=new kn(f,d.itemSize,d.offset,d.normalized)}else{let f=ps(d.type,d.array);p=new(d.isInstancedBufferAttribute?gn:te)(f,d.itemSize,d.normalized)}d.name!==void 0&&(p.name=d.name),d.usage!==void 0&&p.setUsage(d.usage),r.setAttribute(u,p)}let h=t.data.morphAttributes;if(h)for(let u in h){let d=h[u],p=[];for(let f=0,m=d.length;f<m;f++){let v=d[f],g;if(v.isInterleavedBufferAttribute){let _=n(t.data,v.data);g=new kn(_,v.itemSize,v.offset,v.normalized)}else{let _=ps(v.type,v.array);g=new te(_,v.itemSize,v.normalized)}v.name!==void 0&&(g.name=v.name),p.push(g)}r.morphAttributes[u]=p}t.data.morphTargetsRelative&&(r.morphTargetsRelative=!0);let l=t.data.groups||t.data.drawcalls||t.data.offsets;if(l!==void 0)for(let u=0,d=l.length;u!==d;++u){let p=l[u];r.addGroup(p.start,p.count,p.materialIndex)}let c=t.data.boundingSphere;return c!==void 0&&(r.boundingSphere=new be().fromJSON(c)),t.name&&(r.name=t.name),t.userData&&(r.userData=t.userData),r}},xd={},Lh=class extends Fe{constructor(t){super(t)}load(t,e,i,n){let r=this,a=this.path===""?qs.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new yi(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(h){let l=null;try{l=JSON.parse(h)}catch(u){return n!==void 0&&n(u),void Tt("ObjectLoader: Can't parse "+t+".",u.message)}let c=l.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")return n!==void 0&&n(new Error("THREE.ObjectLoader: Can't load "+t)),void Tt("ObjectLoader: Can't load "+t);r.parse(l,e)},i,n)}async loadAsync(t,e){let i=this.path===""?qs.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let n=new yi(this.manager);n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials);let r=await n.loadAsync(t,e),a;try{a=JSON.parse(r)}catch(h){throw new Error("ObjectLoader: Can't parse "+t+". "+h.message)}let o=a.metadata;if(o===void 0||o.type===void 0||o.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await this.parseAsync(a)}parse(t,e){let i=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,n),a=this.parseImages(t.images,function(){e!==void 0&&e(l)}),o=this.parseTextures(t.textures,a),h=this.parseMaterials(t.materials,o),l=this.parseObject(t.object,r,h,o,i),c=this.parseSkeletons(t.skeletons,l);if(this.bindSkeletons(l,c),this.bindLightTargets(l),e!==void 0){let u=!1;for(let d in a)if(a[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(l)}return l}async parseAsync(t){let e=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),n=this.parseGeometries(t.geometries,i),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),h=this.parseObject(t.object,n,o,a,e),l=this.parseSkeletons(t.skeletons,h);return this.bindSkeletons(h,l),this.bindLightTargets(h),h}static registerGeometry(t,e){xd[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let i=0,n=t.length;i<n;i++){let r=new en().fromJSON(t[i]);e[r.uuid]=r}return e}parseSkeletons(t,e){let i={},n={};if(e.traverse(function(r){r.isBone&&(n[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new Oa().fromJSON(t[r],n);i[o.uuid]=o}return i}parseGeometries(t,e){let i={};if(t!==void 0){let n=new Ro;for(let r=0,a=t.length;r<a;r++){let o,h=t[r];switch(h.type){case"BufferGeometry":case"InstancedBufferGeometry":o=n.parse(h);break;default:h.type in vf?o=vf[h.type].fromJSON(h,e):h.type in xd?o=xd[h.type].fromJSON(h,e):ut(`ObjectLoader: Unknown geometry type "${h.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=h.uuid,h.name!==void 0&&(o.name=h.name),h.userData!==void 0&&(o.userData=h.userData),i[h.uuid]=o}}return i}parseMaterials(t,e){let i={},n={};if(t!==void 0){let r=new Ao;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let h=t[a];i[h.uuid]===void 0&&(i[h.uuid]=r.parse(h)),n[h.uuid]=i[h.uuid]}}return n}parseAnimations(t){let e={};if(t!==void 0)for(let i=0;i<t.length;i++){let n=t[i],r=Xn.parse(n);e[r.uuid]=r}return e}parseImages(t,e){let i=this,n={},r;function a(o){if(typeof o=="string"){let h=o;return(function(l){return i.manager.itemStart(l),r.load(l,function(){i.manager.itemEnd(l)},void 0,function(){i.manager.itemError(l),i.manager.itemEnd(l)})})(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(h)?h:i.resourcePath+h)}return o.data?{data:ps(o.type,o.data),width:o.width,height:o.height}:null}if(t!==void 0&&t.length>0){let o=new Xs(e);r=new jn(o),r.setCrossOrigin(this.crossOrigin);for(let h=0,l=t.length;h<l;h++){let c=t[h],u=c.url;if(Array.isArray(u)){let d=[];for(let p=0,f=u.length;p<f;p++){let m=a(u[p]);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new He(m.data,m.width,m.height)))}n[c.uuid]=new Li(d)}else{let d=a(c.url);n[c.uuid]=new Li(d)}}}return n}async parseImagesAsync(t){let e=this,i={},n;async function r(a){if(typeof a=="string"){let o=a,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await n.loadAsync(h)}return a.data?{data:ps(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){n=new jn(this.manager),n.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let h=t[a],l=h.url;if(Array.isArray(l)){let c=[];for(let u=0,d=l.length;u<d;u++){let p=l[u],f=await r(p);f!==null&&(f instanceof HTMLImageElement?c.push(f):c.push(new He(f.data,f.width,f.height)))}i[h.uuid]=new Li(c)}else{let c=await r(h.url);i[h.uuid]=new Li(c)}}}return i}parseTextures(t,e){function i(r,a){return typeof r=="number"?r:(ut("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let n={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&ut('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&ut("ObjectLoader: Undefined image",o.image);let h=e[o.image],l=h.data,c;Array.isArray(l)?(c=new Gn,l.length===6&&(c.needsUpdate=!0)):(c=l&&l.data?new He:new me,l&&(c.needsUpdate=!0)),c.source=h,c.uuid=o.uuid,o.name!==void 0&&(c.name=o.name),o.mapping!==void 0&&(c.mapping=i(o.mapping,J_)),o.channel!==void 0&&(c.channel=o.channel),o.offset!==void 0&&c.offset.fromArray(o.offset),o.repeat!==void 0&&c.repeat.fromArray(o.repeat),o.center!==void 0&&c.center.fromArray(o.center),o.rotation!==void 0&&(c.rotation=o.rotation),o.wrap!==void 0&&(c.wrapS=i(o.wrap[0],wf),c.wrapT=i(o.wrap[1],wf)),o.format!==void 0&&(c.format=o.format),o.internalFormat!==void 0&&(c.internalFormat=o.internalFormat),o.type!==void 0&&(c.type=o.type),o.colorSpace!==void 0&&(c.colorSpace=o.colorSpace),o.minFilter!==void 0&&(c.minFilter=i(o.minFilter,Ef)),o.magFilter!==void 0&&(c.magFilter=i(o.magFilter,Ef)),o.anisotropy!==void 0&&(c.anisotropy=o.anisotropy),o.flipY!==void 0&&(c.flipY=o.flipY),o.generateMipmaps!==void 0&&(c.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(c.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(c.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(c.compareFunction=o.compareFunction),o.normalized!==void 0&&(c.normalized=o.normalized),o.userData!==void 0&&(c.userData=o.userData),n[o.uuid]=c}return n}parseObject(t,e,i,n,r){let a,o,h;function l(d){return e[d]===void 0&&ut("ObjectLoader: Undefined geometry",d),e[d]}function c(d){if(d!==void 0){if(Array.isArray(d)){let p=[];for(let f=0,m=d.length;f<m;f++){let v=d[f];i[v]===void 0&&ut("ObjectLoader: Undefined material",v),p.push(i[v])}return p}return i[d]===void 0&&ut("ObjectLoader: Undefined material",d),i[d]}}function u(d){return n[d]===void 0&&ut("ObjectLoader: Undefined texture",d),n[d]}switch(t.type){case"Scene":a=new Mr,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new gt(t.background):a.background=u(t.background)),t.environment!==void 0&&(a.environment=u(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new La(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new Ia(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new Se(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"OrthographicCamera":a=new qn(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"AmbientLight":a=new To(t.color,t.intensity);break;case"DirectionalLight":a=new bo(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Nr(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new wo(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new So(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"";break;case"HemisphereLight":a=new yo(t.color,t.groundColor,t.intensity);break;case"LightProbe":let d=new js().fromArray(t.sh);a=new Eo(d,t.intensity);break;case"SkinnedMesh":o=l(t.geometry),h=c(t.material),a=new Ua(o,h),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":o=l(t.geometry),h=c(t.material),a=new Jt(o,h);break;case"InstancedMesh":o=l(t.geometry),h=c(t.material);let p=t.count,f=t.instanceMatrix,m=t.instanceColor;a=new br(o,h,p),a.instanceMatrix=new gn(new Float32Array(f.array),16),m!==void 0&&(a.instanceColor=new gn(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":o=l(t.geometry),h=c(t.material),a=new Ba(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,h),a.geometry=o,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(v=>{let g=null,_=null;return v.boundingBox!==void 0&&(g=new Ae().fromJSON(v.boundingBox)),v.boundingSphere!==void 0&&(_=new be().fromJSON(v.boundingSphere)),{...v,boundingBox:g,boundingSphere:_}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t._availableInstanceIds,a._availableGeometryIds=t._availableGeometryIds,a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=u(t.matricesTexture.uuid),a._indirectTexture=u(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=u(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new be().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new Ae().fromJSON(t.boundingBox));break;case"LOD":a=new Na;break;case"Line":a=new Bi(l(t.geometry),c(t.material));break;case"LineLoop":a=new za(l(t.geometry),c(t.material));break;case"LineSegments":a=new pi(l(t.geometry),c(t.material));break;case"PointCloud":case"Points":a=new ka(l(t.geometry),c(t.material));break;case"Sprite":a=new Da(c(t.material));break;case"Group":a=new Di;break;case"Bone":a=new As;break;default:a=new Zt}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.up!==void 0&&a.up.fromArray(t.up),t.pivot!==void 0&&(a.pivot=new R().fromArray(t.pivot)),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let d=t.children;for(let p=0;p<d.length;p++)a.add(this.parseObject(d[p],e,i,n,r))}if(t.animations!==void 0){let d=t.animations;for(let p=0;p<d.length;p++){let f=d[p];a.animations.push(r[f])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate);let d=t.levels;for(let p=0;p<d.length;p++){let f=d[p],m=a.getObjectByProperty("uuid",f.object);m!==void 0&&a.addLevel(m,f.distance,f.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){let n=e[i.skeleton];n===void 0?ut("ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(n,i.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let i=e.target,n=t.getObjectByProperty("uuid",i);e.target=n!==void 0?n:new Zt}})}},J_={UVMapping:Bo,CubeReflectionMapping:bn,CubeRefractionMapping:302,EquirectangularReflectionMapping:303,EquirectangularRefractionMapping:304,CubeUVReflectionMapping:306},wf={RepeatWrapping:fs,ClampToEdgeWrapping:di,MirroredRepeatWrapping:Fn},Ef={NearestFilter:We,NearestMipmapNearestFilter:1004,NearestMipmapLinearFilter:1005,LinearFilter:ae,LinearMipmapNearestFilter:1007,LinearMipmapLinearFilter:Si},yd=new WeakMap,Dh=class extends Fe{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ut("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ut("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ni.get(`image-bitmap:${t}`);if(a!==void 0)return r.manager.itemStart(t),a.then?void a.then(l=>{yd.has(a)===!0?(n&&n(yd.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(l),r.manager.itemEnd(t))}):void setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let h=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){Ni.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t)}).catch(function(l){n&&n(l),yd.set(h,l),Ni.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ni.add(`image-bitmap:${t}`,h),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ql,Ys=class{static getContext(){return Ql===void 0&&(Ql=new(window.AudioContext||window.webkitAudioContext)),Ql}static setContext(t){Ql=t}},Nh=class extends Fe{constructor(t){super(t)}load(t,e,i,n){let r=this,a=new yi(this.manager);function o(h){n?n(h):Tt(h),r.manager.itemError(t)}a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(h){try{let l=h.slice(0),c=Ys.getContext(),u=t+"#decode";r.manager.itemStart(u),c.decodeAudioData(l,function(d){e(d),r.manager.itemEnd(u)}).catch(function(d){o(d),r.manager.itemEnd(u)})}catch(l){o(l)}},i,n)}},Af=new Lt,Cf=new Lt,lr=new Lt,Uh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Se,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Se,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,lr.copy(t.projectionMatrix);let i=e.eyeSep/2,n=i*e.near/e.focus,r=e.near*Math.tan(fr*e.fov*.5)/e.zoom,a,o;Cf.elements[12]=-i,Af.elements[12]=i,a=-r*e.aspect+n,o=r*e.aspect+n,lr.elements[0]=2*e.near/(o-a),lr.elements[8]=(o+a)/(o-a),this.cameraL.projectionMatrix.copy(lr),a=-r*e.aspect-n,o=r*e.aspect-n,lr.elements[0]=2*e.near/(o-a),lr.elements[8]=(o+a)/(o-a),this.cameraR.projectionMatrix.copy(lr)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(Cf),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(Af)}},cs=-90,Po=class extends Zt{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Se(cs,1,t,e);n.layers=this.layers,this.add(n);let r=new Se(cs,1,t,e);r.layers=this.layers,this.add(r);let a=new Se(cs,1,t,e);a.layers=this.layers,this.add(a);let o=new Se(cs,1,t,e);o.layers=this.layers,this.add(o);let h=new Se(cs,1,t,e);h.layers=this.layers,this.add(h);let l=new Se(cs,1,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,h]=e;for(let l of e)this.remove(l);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else{if(t!==Bn)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1)}for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,l,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(i,0,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Io=class extends Se{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Lo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=K_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function K_(){this._document.hidden===!1&&this.reset()}var hr=new R,Md=new _e,$_=new R,cr=new R,ur=new R,Oh=class extends Zt{constructor(){super(),this.type="AudioListener",this.context=Ys.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Lo}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(hr,Md,$_),cr.set(0,0,-1).applyQuaternion(Md),ur.set(0,1,0).applyQuaternion(Md),e.positionX){let i=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(hr.x,i),e.positionY.linearRampToValueAtTime(hr.y,i),e.positionZ.linearRampToValueAtTime(hr.z,i),e.forwardX.linearRampToValueAtTime(cr.x,i),e.forwardY.linearRampToValueAtTime(cr.y,i),e.forwardZ.linearRampToValueAtTime(cr.z,i),e.upX.linearRampToValueAtTime(ur.x,i),e.upY.linearRampToValueAtTime(ur.y,i),e.upZ.linearRampToValueAtTime(ur.z,i)}else e.setPosition(hr.x,hr.y,hr.z),e.setOrientation(cr.x,cr.y,cr.z,ur.x,ur.y,ur.z)}},Do=class extends Zt{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0)return void ut("Audio: Audio is already playing.");if(this.hasPlaybackControl===!1)return void ut("Audio: this Audio has no playback control.");this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl!==!1)return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this;ut("Audio: this Audio has no playback control.")}stop(t=0){if(this.hasPlaybackControl!==!1)return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this;ut("Audio: this Audio has no playback control.")}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl!==!1)return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this;ut("Audio: this Audio has no playback control.")}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(ut("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl!==!1)return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this;ut("Audio: this Audio has no playback control.")}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(ut("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},dr=new R,Rf=new _e,Q_=new R,pr=new R,Fh=class extends Do{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,i){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=i,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(dr,Rf,Q_),pr.set(0,0,1).applyQuaternion(Rf);let e=this.panner;if(e.positionX){let i=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(dr.x,i),e.positionY.linearRampToValueAtTime(dr.y,i),e.positionZ.linearRampToValueAtTime(dr.z,i),e.orientationX.linearRampToValueAtTime(pr.x,i),e.orientationY.linearRampToValueAtTime(pr.y,i),e.orientationZ.linearRampToValueAtTime(pr.z,i)}else e.setPosition(dr.x,dr.y,dr.z),e.setOrientation(pr.x,pr.y,pr.z)}},Bh=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let i=0;i<e.length;i++)t+=e[i];return t/e.length}},No=class{constructor(t,e,i){let n,r,a;switch(this.binding=t,this.valueSize=i,e){case"quaternion":n=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*i),this._workIndex=5;break;case"string":case"bool":n=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(5*i);break;default:n=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*i)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let i=this.buffer,n=this.valueSize,r=t*n+n,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==n;++o)i[r+o]=i[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(i,r,0,o,n)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,n,0,t,i),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,i=this.buffer,n=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let h=e*this._origIndex;this._mixBufferRegion(i,n,h,1-r,e)}a>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*e,1,e);for(let h=e,l=e+e;h!==l;++h)if(i[h]!==i[h+e]){o.setValue(i,n);break}}saveOriginalState(){let t=this.binding,e=this.buffer,i=this.valueSize,n=i*this._origIndex;t.getValue(e,n);for(let r=i,a=n;r!==a;++r)e[r]=e[n+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=3*this.valueSize;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let i=t;i<e;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[e+i]=this.buffer[t+i]}_select(t,e,i,n,r){if(n>=.5)for(let a=0;a!==r;++a)t[e+a]=t[i+a]}_slerp(t,e,i,n){_e.slerpFlat(t,e,t,e,t,i,n)}_slerpAdditive(t,e,i,n,r){let a=this._workIndex*r;_e.multiplyQuaternionsFlat(t,a,t,e,t,i),_e.slerpFlat(t,e,t,e,t,a,n)}_lerp(t,e,i,n,r){let a=1-n;for(let o=0;o!==r;++o){let h=e+o;t[h]=t[h]*a+t[i+o]*n}}_lerpAdditive(t,e,i,n,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[i+a]*n}}},Ep="\\[\\]\\.:\\/",tv=new RegExp("["+Ep+"]","g"),Sd="[^"+Ep+"]",ev="[^"+Ep.replace("\\.","")+"]",iv=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Sd)+/(WCOD+)?/.source.replace("WCOD",ev)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sd)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sd)+"$"),nv=["material","materials","bones","map"],ie=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tv,"")}static parseTrackName(t){let e=iv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);nv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void ut("PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material)return void Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void Tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void Tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void Tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[i]===void 0)return void Tt("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[i]}if(l!==void 0){if(t[l]===void 0)return void Tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[l]}}let a=t[n];if(a===void 0)return void Tt("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+n+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry)return void Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=class{constructor(s,t,e){let i=e||ie.parseTrackName(t);this._targetGroup=s,this._bindings=s.subscribe_(t,i)}getValue(s,t){this.bind();let e=this._targetGroup.nCachedObjects_,i=this._bindings[e];i!==void 0&&i.getValue(s,t)}setValue(s,t){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=e.length;i!==n;++i)e[i].setValue(s,t)}bind(){let s=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=s.length;t!==e;++t)s[t].bind()}unbind(){let s=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=s.length;t!==e;++t)s[t].unbind()}},ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray],ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ui(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let i=0,n=arguments.length;i!==n;++i)t[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,i=this._paths,n=this._parsedPaths,r=this._bindings,a=r.length,o,h=t.length,l=this.nCachedObjects_;for(let c=0,u=arguments.length;c!==u;++c){let d=arguments[c],p=d.uuid,f=e[p];if(f===void 0){f=h++,e[p]=f,t.push(d);for(let m=0,v=a;m!==v;++m)r[m].push(new ie(d,i[m],n[m]))}else if(f<l){o=t[f];let m=--l,v=t[m];e[v.uuid]=f,t[f]=v,e[p]=m,t[m]=d;for(let g=0,_=a;g!==_;++g){let x=r[g],y=x[m],S=x[f];x[f]=y,S===void 0&&(S=new ie(d,i[g],n[g])),x[m]=S}}else t[f]!==o&&Tt("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let t=this._objects,e=this._indicesByUUID,i=this._bindings,n=i.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let h=arguments[a],l=h.uuid,c=e[l];if(c!==void 0&&c>=r){let u=r++,d=t[u];e[d.uuid]=c,t[c]=d,e[l]=u,t[u]=h;for(let p=0,f=n;p!==f;++p){let m=i[p],v=m[u],g=m[c];m[c]=v,m[u]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,i=this._bindings,n=i.length,r=this.nCachedObjects_,a=t.length;for(let o=0,h=arguments.length;o!==h;++o){let l=arguments[o].uuid,c=e[l];if(c!==void 0)if(delete e[l],c<r){let u=--r,d=t[u],p=--a,f=t[p];e[d.uuid]=c,t[c]=d,e[f.uuid]=u,t[u]=f,t.pop();for(let m=0,v=n;m!==v;++m){let g=i[m],_=g[u],x=g[p];g[c]=_,g[u]=x,g.pop()}}else{let u=--a,d=t[u];u>0&&(e[d.uuid]=c),t[c]=d,t.pop();for(let p=0,f=n;p!==f;++p){let m=i[p];m[c]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let i=this._bindingsIndicesByPath,n=i[t],r=this._bindings;if(n!==void 0)return r[n];let a=this._paths,o=this._parsedPaths,h=this._objects,l=h.length,c=this.nCachedObjects_,u=new Array(l);n=r.length,i[t]=n,a.push(t),o.push(e),r.push(u);for(let d=c,p=h.length;d!==p;++d){let f=h[d];u[d]=new ie(f,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,i=e[t];if(i!==void 0){let n=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,h=a[o];e[t[o]]=i,a[i]=h,a.pop(),r[i]=r[o],r.pop(),n[i]=n[o],n.pop()}}},Uo=class{constructor(t,e,i=null,n=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=i,this.blendMode=n;let r=e.tracks,a=r.length,o=new Array(a),h={endingStart:Un,endingEnd:Un};for(let l=0;l!==a;++l){let c=r[l].createInterpolant(null);o[l]=c,c.settings&&Object.assign(h,c.settings),c.settings=h}this._interpolantSettings=h,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,i=!1){if(t.fadeOut(e),this.fadeIn(e),i===!0){let n=this._clip.duration,r=t._clip.duration,a=r/n,o=n/r;t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,i=!1){return t.crossFadeFrom(this,e,i)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,i){let n=this._mixer,r=n.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);let h=o.parameterPositions,l=o.sampleValues;return h[0]=r,h[1]=r+i,l[0]=t/a,l[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,i,n){if(!this.enabled)return void this._updateWeight(t);let r=this._startTime;if(r!==null){let h=(t-r)*i;h<0||i===0?e=0:(this._startTime=null,e=i*h)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let h=this._interpolants,l=this._propertyBindings;if(this.blendMode===mu)for(let c=0,u=h.length;c!==u;++c)h[c].evaluate(a),l[c].accumulateAdditive(o);else for(let c=0,u=h.length;c!==u;++c)h[c].evaluate(a),l[c].accumulate(n,o)}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let i=this._weightInterpolant;if(i!==null){let n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let i=this._timeScaleInterpolant;i!==null&&(e*=i.evaluate(t)[0],t>i.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e))}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,i=this.loop,n=this.time+t,r=this._loopCount,a=i===2202;if(t===0)return r===-1||!a||1&~r?n:e-n;if(i===2200){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(n>=e)n=e;else{if(!(n<0)){this.time=n;break t}n=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),n>=e||n<0){let o=Math.floor(n/e);n-=e*o,r+=Math.abs(o);let h=this.repetitions-r;if(h<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=t>0?e:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(h===1){let l=t<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=n;if(a&&!(1&~r))return e-n}return n}_setEndings(t,e,i){let n=this._interpolantSettings;i?(n.endingStart=On,n.endingEnd=On):(n.endingStart=t?this.zeroSlopeAtStart?On:Un:_s,n.endingEnd=e?this.zeroSlopeAtEnd?On:Un:_s)}_scheduleFading(t,e,i){let n=this._mixer,r=n.time,a=this._weightInterpolant;a===null&&(a=n._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,h=a.sampleValues;return o[0]=r,h[0]=e,o[1]=r+t,h[1]=i,this}},rv=new Float32Array(1),kh=class extends ri{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let i=t._localRoot||this._root,n=t._clip.tracks,r=n.length,a=t._propertyBindings,o=t._interpolants,h=i.uuid,l=this._bindingsByRootAndName,c=l[h];c===void 0&&(c={},l[h]=c);for(let u=0;u!==r;++u){let d=n[u],p=d.name,f=c[p];if(f!==void 0)++f.referenceCount,a[u]=f;else{if(f=a[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,h,p));continue}let m=e&&e._propertyBindings[u].binding.parsedPath;f=new No(ie.create(i,p,m),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,h,p),a[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let i=(t._localRoot||this._root).uuid,n=t._clip.uuid,r=this._actionsByClip[n];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,n,i)}let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,i){let n=this._actions,r=this._actionsByClip,a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=n.length,n.push(t),a.actionByRoot[i]=t}_removeInactiveAction(t){let e=this._actions,i=e[e.length-1],n=t._cacheIndex;i._cacheIndex=n,e[n]=i,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a[r],h=o.knownActions,l=h[h.length-1],c=t._byClipCacheIndex;l._byClipCacheIndex=c,h[c]=l,h.pop(),t._byClipCacheIndex=null,delete o.actionByRoot[(t._localRoot||this._root).uuid],h.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,i=t._cacheIndex,n=this._nActiveActions++,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_takeBackAction(t){let e=this._actions,i=t._cacheIndex,n=--this._nActiveActions,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_addInactiveBinding(t,e,i){let n=this._bindingsByRootAndName,r=this._bindings,a=n[e];a===void 0&&(a={},n[e]=a),a[i]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,i=t.binding,n=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[n],h=e[e.length-1],l=t._cacheIndex;h._cacheIndex=l,e[l]=h,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[n]}_lendBinding(t){let e=this._bindings,i=t._cacheIndex,n=this._nActiveBindings++,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_takeBackBinding(t){let e=this._bindings,i=t._cacheIndex,n=--this._nActiveBindings,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,i=t[e];return i===void 0&&(i=new Hs(new Float32Array(2),new Float32Array(2),1,rv),i.__cacheIndex=e,t[e]=i),i}_takeBackControlInterpolant(t){let e=this._controlInterpolants,i=t.__cacheIndex,n=--this._nActiveControlInterpolants,r=e[n];t.__cacheIndex=n,e[n]=t,r.__cacheIndex=i,e[i]=r}clipAction(t,e,i){let n=e||this._root,r=n.uuid,a=typeof t=="string"?Xn.findByName(n,t):t,o=a!==null?a.uuid:t,h=this._actionsByClip[o],l=null;if(i===void 0&&(i=a!==null?a.blendMode:dp),h!==void 0){let u=h.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;l=h.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let c=new Uo(this,a,e,i);return this._bindAction(c,l),this._addInactiveAction(c,o,r),c}existingAction(t,e){let i=e||this._root,n=i.uuid,r=typeof t=="string"?Xn.findByName(i,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[n]||null}stopAllAction(){let t=this._actions;for(let e=this._nActiveActions-1;e>=0;--e)t[e].stop();return this}update(t){t*=this.timeScale;let e=this._actions,i=this._nActiveActions,n=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let l=0;l!==i;++l)e[l]._update(n,t,r,a);let o=this._bindings,h=this._nActiveBindings;for(let l=0;l!==h;++l)o[l].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,i=t.uuid,n=this._actionsByClip,r=n[i];if(r!==void 0){let a=r.knownActions;for(let o=0,h=a.length;o!==h;++o){let l=a[o];this._deactivateAction(l);let c=l._cacheIndex,u=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=c,e[c]=u,e.pop(),this._removeInactiveBindingsForAction(l)}delete n[i]}}uncacheRoot(t){let e=t.uuid,i=this._actionsByClip;for(let r in i){let a=i[r].actionByRoot[e];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let n=this._bindingsByRootAndName[e];if(n!==void 0)for(let r in n){let a=n[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let i=this.existingAction(t,e);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},Gh=class extends bs{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isRenderTarget3D=!0,this.depth=i,this.texture=new vr(null,t,e,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}},Vh=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},sv=0,Hh=class extends ri{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:sv++}),this.name="",this.usage=ys,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let i=0,n=e.length;i<n;i++){let r=Array.isArray(e[i])?e[i]:[e[i]];for(let a=0;a<r.length;a++)this.uniforms.push(r[a].clone())}return this}clone(){return new this.constructor().copy(this)}},Wh=class extends Sr{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Xh=class{constructor(t,e,i,n,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=i,this.elementSize=n,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Pf=new Lt,jh=class{constructor(t,e,i=0,n=1/0){this.ray=new Oi(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Tt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(t,e=!0,i=[]){return Fd(t,this,i,e),i.sort(If),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Fd(t[n],this,i,e);return i.sort(If),i}};function If(s,t){return s.distance-t.distance}function Fd(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Fd(r[a],t,e,!0)}}var qh=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ut("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Ur=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=It(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(It(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Yh=class{constructor(t=1,e=0,i=0){this.radius=t,this.theta=e,this.y=i}set(t,e,i){return this.radius=t,this.theta=e,this.y=i,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+i*i),this.theta=Math.atan2(t,i),this.y=e,this}clone(){return new this.constructor().copy(this)}},Ip=class Ip{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Ip.prototype.isMatrix2=!0;var Zh=Ip,Lf=new rt,Jh=class{constructor(t=new rt(1/0,1/0),e=new rt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Lf.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Lf).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Df=new R,th=new R,us=new R,ds=new R,bd=new R,av=new R,ov=new R,Kh=class{constructor(t=new R,e=new R){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Df.subVectors(t,this.start),th.subVectors(this.end,this.start);let i=th.dot(th);if(i===0)return 0;let n=th.dot(Df)/i;return e&&(n=It(n,0,1)),n}closestPointToPoint(t,e,i){let n=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(n).add(this.start)}distanceSqToLine3(t,e=av,i=ov){let n=10000000000000001e-32,r,a,o=this.start,h=t.start,l=this.end,c=t.end;us.subVectors(l,o),ds.subVectors(c,h),bd.subVectors(o,h);let u=us.dot(us),d=ds.dot(ds),p=ds.dot(bd);if(u<=n&&d<=n)return e.copy(o),i.copy(h),e.sub(i),e.dot(e);if(u<=n)r=0,a=p/d,a=It(a,0,1);else{let f=us.dot(bd);if(d<=n)a=0,r=It(-f/u,0,1);else{let m=us.dot(ds),v=u*d-m*m;r=v!==0?It((m*p-f*d)/v,0,1):0,a=(m*r+p)/d,a<0?(a=0,r=It(-f/u,0,1)):a>1&&(a=1,r=It((m-f)/u,0,1))}}return e.copy(o).addScaledVector(us,r),i.copy(h).addScaledVector(ds,a),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Nf=new R,$h=class extends Zt{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let i=new Nt,n=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,h=32;a<h;a++,o++){let l=a/h*Math.PI*2,c=o/h*Math.PI*2;n.push(Math.cos(l),Math.sin(l),1,Math.cos(c),Math.sin(c),1)}i.setAttribute("position",new vt(n,3));let r=new De({fog:!1,toneMapped:!1});this.cone=new pi(i,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Nf.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Nf),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Dn=new R,eh=new Lt,Td=new Lt,Qh=class extends pi{constructor(t){let e=qg(t),i=new Nt,n=[],r=[];for(let h=0;h<e.length;h++){let l=e[h];l.parent&&l.parent.isBone&&(n.push(0,0,0),n.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}i.setAttribute("position",new vt(n,3)),i.setAttribute("color",new vt(r,3)),super(i,new De({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0})),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let a=new gt(255),o=new gt(65280);this.setColors(a,o)}updateMatrixWorld(t){let e=this.bones,i=this.geometry,n=i.getAttribute("position");Td.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(eh.multiplyMatrices(Td,o.matrixWorld),Dn.setFromMatrixPosition(eh),n.setXYZ(a,Dn.x,Dn.y,Dn.z),eh.multiplyMatrices(Td,o.parent.matrixWorld),Dn.setFromMatrixPosition(eh),n.setXYZ(a+1,Dn.x,Dn.y,Dn.z),a+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let n=0;n<i.count;n+=2)i.setXYZ(n,t.r,t.g,t.b),i.setXYZ(n+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function qg(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...qg(s.children[e]));return t}var tc=class extends Jt{constructor(t,e,i){super(new zs(e,4,2),new Fi({wireframe:!0,fog:!1,toneMapped:!1})),this.light=t,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},lv=new R,Uf=new gt,Of=new gt,ec=class extends Zt{constructor(t,e,i){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";let n=new Bs(e);n.rotateY(.5*Math.PI),this.material=new Fi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=n.getAttribute("position"),a=new Float32Array(3*r.count);n.setAttribute("color",new te(a,3)),this.add(new Jt(n,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Uf.copy(this.light.color),Of.copy(this.light.groundColor);for(let i=0,n=e.count;i<n;i++){let r=i<n/2?Uf:Of;e.setXYZ(i,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(lv.setFromMatrixPosition(this.light.matrixWorld).negate())}},ic=class extends pi{constructor(t=10,e=10,i=4473924,n=8947848){i=new gt(i),n=new gt(n);let r=e/2,a=t/e,o=t/2,h=[],l=[];for(let u=0,d=0,p=-o;u<=e;u++,p+=a){h.push(-o,0,p,o,0,p),h.push(p,0,-o,p,0,o);let f=u===r?i:n;f.toArray(l,d),d+=3,f.toArray(l,d),d+=3,f.toArray(l,d),d+=3,f.toArray(l,d),d+=3}let c=new Nt;c.setAttribute("position",new vt(h,3)),c.setAttribute("color",new vt(l,3)),super(c,new De({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},nc=class extends pi{constructor(t=10,e=16,i=8,n=64,r=4473924,a=8947848){r=new gt(r),a=new gt(a);let o=[],h=[];if(e>1)for(let c=0;c<e;c++){let u=c/e*(2*Math.PI),d=Math.sin(u)*t,p=Math.cos(u)*t;o.push(0,0,0),o.push(d,0,p);let f=1&c?r:a;h.push(f.r,f.g,f.b),h.push(f.r,f.g,f.b)}for(let c=0;c<i;c++){let u=1&c?r:a,d=t-t/i*c;for(let p=0;p<n;p++){let f=p/n*(2*Math.PI),m=Math.sin(f)*d,v=Math.cos(f)*d;o.push(m,0,v),h.push(u.r,u.g,u.b),f=(p+1)/n*(2*Math.PI),m=Math.sin(f)*d,v=Math.cos(f)*d,o.push(m,0,v),h.push(u.r,u.g,u.b)}}let l=new Nt;l.setAttribute("position",new vt(o,3)),l.setAttribute("color",new vt(h,3)),super(l,new De({vertexColors:!0,toneMapped:!1})),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Ff=new R,ih=new R,Bf=new R,rc=class extends Zt{constructor(t,e,i){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",e===void 0&&(e=1);let n=new Nt;n.setAttribute("position",new vt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new De({fog:!1,toneMapped:!1});this.lightPlane=new Bi(n,r),this.add(this.lightPlane),n=new Nt,n.setAttribute("position",new vt([0,0,0,0,0,1],3)),this.targetLine=new Bi(n,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Ff.setFromMatrixPosition(this.light.matrixWorld),ih.setFromMatrixPosition(this.light.target.matrixWorld),Bf.subVectors(ih,Ff),this.lightPlane.lookAt(ih),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(ih),this.targetLine.scale.z=Bf.length()}},nh=new R,pe=new Dr,sc=class extends pi{constructor(t){let e=new Nt,i=new De({color:16777215,vertexColors:!0,toneMapped:!1}),n=[],r=[],a={};function o(f,m){h(f),h(m)}function h(f){n.push(0,0,0),r.push(0,0,0),a[f]===void 0&&(a[f]=[]),a[f].push(n.length/3-1)}o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4"),e.setAttribute("position",new vt(n,3)),e.setAttribute("color",new vt(r,3)),super(e,i),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let l=new gt(16755200),c=new gt(16711680),u=new gt(43775),d=new gt(16777215),p=new gt(3355443);this.setColors(l,c,u,d,p)}setColors(t,e,i,n,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,i.r,i.g,i.b),a.setXYZ(33,i.r,i.g,i.b),a.setXYZ(34,i.r,i.g,i.b),a.setXYZ(35,i.r,i.g,i.b),a.setXYZ(36,i.r,i.g,i.b),a.setXYZ(37,i.r,i.g,i.b),a.setXYZ(38,n.r,n.g,n.b),a.setXYZ(39,n.r,n.g,n.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,i,n;if(pe.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)i=1,n=0;else if(this.camera.coordinateSystem===Ui)i=-1,n=1;else{if(this.camera.coordinateSystem!==Bn)throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);i=0,n=1}ge("c",e,t,pe,0,0,i),ge("t",e,t,pe,0,0,n),ge("n1",e,t,pe,-1,-1,i),ge("n2",e,t,pe,1,-1,i),ge("n3",e,t,pe,-1,1,i),ge("n4",e,t,pe,1,1,i),ge("f1",e,t,pe,-1,-1,n),ge("f2",e,t,pe,1,-1,n),ge("f3",e,t,pe,-1,1,n),ge("f4",e,t,pe,1,1,n),ge("u1",e,t,pe,.7,1.1,i),ge("u2",e,t,pe,-.7,1.1,i),ge("u3",e,t,pe,0,2,i),ge("cf1",e,t,pe,-1,0,n),ge("cf2",e,t,pe,1,0,n),ge("cf3",e,t,pe,0,-1,n),ge("cf4",e,t,pe,0,1,n),ge("cn1",e,t,pe,-1,0,i),ge("cn2",e,t,pe,1,0,i),ge("cn3",e,t,pe,0,-1,i),ge("cn4",e,t,pe,0,1,i),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function ge(s,t,e,i,n,r,a){nh.set(n,r,a).unproject(i);let o=t[s];if(o!==void 0){let h=e.getAttribute("position");for(let l=0,c=o.length;l<c;l++)h.setXYZ(o[l],nh.x,nh.y,nh.z)}}var rh=new Ae,ac=class extends pi{constructor(t,e=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=new Float32Array(24),r=new Nt;r.setIndex(new te(i,1)),r.setAttribute("position",new te(n,3)),super(r,new De({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&rh.setFromObject(this.object),rh.isEmpty())return;let t=rh.min,e=rh.max,i=this.geometry.attributes.position,n=i.array;n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=t.x,n[4]=e.y,n[5]=e.z,n[6]=t.x,n[7]=t.y,n[8]=e.z,n[9]=e.x,n[10]=t.y,n[11]=e.z,n[12]=e.x,n[13]=e.y,n[14]=t.z,n[15]=t.x,n[16]=e.y,n[17]=t.z,n[18]=t.x,n[19]=t.y,n[20]=t.z,n[21]=e.x,n[22]=t.y,n[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},oc=class extends pi{constructor(t,e=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=new Nt;n.setIndex(new te(i,1)),n.setAttribute("position",new vt([1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],3)),super(n,new De({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},lc=class extends Bi{constructor(t,e=1,i=16776960){let n=i,r=new Nt;r.setAttribute("position",new vt([1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],3)),r.computeBoundingSphere(),super(r,new De({color:n,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let a=new Nt;a.setAttribute("position",new vt([1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],3)),a.computeBoundingSphere(),this.add(new Jt(a,new Fi({color:n,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},zf=new R,sh,wd,hc=class extends Zt{constructor(t=new R(0,0,1),e=new R(0,0,0),i=1,n=16776960,r=.2*i,a=.2*r){super(),this.type="ArrowHelper",sh===void 0&&(sh=new Nt,sh.setAttribute("position",new vt([0,0,0,0,1,0],3)),wd=new Is(.5,1,5,1),wd.translate(0,-.5,0)),this.position.copy(e),this.line=new Bi(sh,new De({color:n,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Jt(wd,new Fi({color:n,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{zf.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(zf,e)}}setLength(t,e=.2*t,i=.2*e){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},cc=class extends pi{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],i=new Nt;i.setAttribute("position",new vt(e,3)),i.setAttribute("color",new vt([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3)),super(i,new De({vertexColors:!0,toneMapped:!1})),this.type="AxesHelper"}setColors(t,e,i){let n=new gt,r=this.geometry.attributes.color.array;return n.set(t),n.toArray(r,0),n.toArray(r,3),n.set(e),n.toArray(r,6),n.toArray(r,9),n.set(i),n.toArray(r,12),n.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},uc=class{constructor(){this.type="ShapePath",this.color=new gt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Ar,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,i,n){return this.currentPath.quadraticCurveTo(t,e,i,n),this}bezierCurveTo(t,e,i,n,r,a){return this.currentPath.bezierCurveTo(t,e,i,n,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(v,g){let _=g.length,x=!1;for(let y=_-1,S=0;S<_;y=S++){let M=g[y],w=g[S],D=w.x-M.x,C=w.y-M.y;if(Math.abs(C)>Number.EPSILON){if(C<0&&(M=g[S],D=-D,w=g[y],C=-C),v.y<M.y||v.y>w.y)continue;if(v.y===M.y){if(v.x===M.x)return!0}else{let I=C*(v.x-M.x)-D*(v.y-M.y);if(I===0)return!0;if(I<0)continue;x=!x}}else{if(v.y!==M.y)continue;if(w.x<=v.x&&v.x<=M.x||M.x<=v.x&&v.x<=w.x)return!0}}return x}let i=vi.isClockWise,n=this.subPaths;if(n.length===0)return[];let r,a,o,h=[];if(n.length===1)return a=n[0],o=new en,o.curves=a.curves,h.push(o),h;let l=!i(n[0].getPoints());l=t?!l:l;let c=[],u=[],d,p,f=[],m=0;u[m]=void 0,f[m]=[];for(let v=0,g=n.length;v<g;v++)a=n[v],d=a.getPoints(),r=i(d),r=t?!r:r,r?(!l&&u[m]&&m++,u[m]={s:new en,p:d},u[m].s.curves=a.curves,l&&m++,f[m]=[]):f[m].push({h:a,p:d[0]});if(!u[0])return(function(v){let g=[];for(let _=0,x=v.length;_<x;_++){let y=v[_],S=new en;S.curves=y.curves,g.push(S)}return g})(n);if(u.length>1){let v=!1,g=0;for(let _=0,x=u.length;_<x;_++)c[_]=[];for(let _=0,x=u.length;_<x;_++){let y=f[_];for(let S=0;S<y.length;S++){let M=y[S],w=!0;for(let D=0;D<u.length;D++)e(M.p,u[D].p)&&(_!==D&&g++,w?(w=!1,c[D].push(M)):v=!0);w&&c[_].push(M)}}g>0&&v===!1&&(f=c)}for(let v=0,g=u.length;v<g;v++){o=u[v].s,h.push(o),p=f[v];for(let _=0,x=p.length;_<x;_++)o.holes.push(p[_].h)}return h}},Zs=class extends ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){t!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=t):ut("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function vu(s,t,e,i){let n=(function(r){switch(r){case ai:case Lc:return{byteLength:1,components:1};case zr:case Dc:case Hi:return{byteLength:2,components:1};case Ho:case Wo:return{byteLength:2,components:4};case Vi:case Vo:case Xe:return{byteLength:4,components:1};case Nc:case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)})(i);switch(e){case 1021:return s*t;case Xo:case ia:return s*t/n.components*n.byteLength;case 1030:case 1031:return s*t*2/n.components*n.byteLength;case 1022:return s*t*3/n.components*n.byteLength;case Qe:case 1033:return s*t*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}var dc=class{static contain(t,e){return(function(i,n){let r=i.image&&i.image.width?i.image.width/i.image.height:1;return r>n?(i.repeat.x=1,i.repeat.y=r/n,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=n/r,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i})(t,e)}static cover(t,e){return(function(i,n){let r=i.image&&i.image.width?i.image.width/i.image.height:1;return r>n?(i.repeat.x=n/r,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=r/n,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i})(t,e)}static fill(t){return(function(e){return e.repeat.x=1,e.repeat.y=1,e.offset.x=0,e.offset.y=0,e})(t)}static getByteLength(t,e,i,n){return vu(t,e,i,n)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}})),typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function g0(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function hv(s){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let i=t.get(e);i&&(s.deleteBuffer(i.buffer),t.delete(e))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let r=t.get(e);return void((!r||r.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let n=t.get(e);if(n===void 0)t.set(e,(function(r,a){let o=r.array,h=r.usage,l=o.byteLength,c=s.createBuffer(),u;if(s.bindBuffer(a,c),s.bufferData(a,o,h),r.onUploadCallback(),o instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=s.HALF_FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?s.HALF_FLOAT:s.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=s.SHORT;else if(o instanceof Uint32Array)u=s.UNSIGNED_INT;else if(o instanceof Int32Array)u=s.INT;else if(o instanceof Int8Array)u=s.BYTE;else if(o instanceof Uint8Array)u=s.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=s.UNSIGNED_BYTE}return{buffer:c,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:l}})(e,i));else if(n.version<e.version){if(n.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let h=a.array,l=a.updateRanges;if(s.bindBuffer(o,r),l.length===0)s.bufferSubData(o,0,h);else{l.sort((u,d)=>u.start-d.start);let c=0;for(let u=1;u<l.length;u++){let d=l[c],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++c,l[c]=p)}l.length=c+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];s.bufferSubData(o,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,e,i),n.version=e.version}}}}var Vt={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ft={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new R},probesMax:{value:new R},probesResolution:{value:new R}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Wi={basic:{uniforms:qe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:qe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:qe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:qe([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:qe([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new gt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:qe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:qe([ft.points,ft.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:qe([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:qe([ft.common,ft.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:qe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:qe([ft.sprite,ft.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:qe([ft.common,ft.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:qe([ft.lights,ft.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Wi.physical={uniforms:qe([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var xu={r:0,b:0,g:0},cv=new Lt,_0=new Bt;function uv(s,t,e,i,n,r){let a=new gt(0),o,h,l=n===!0?0:1,c=null,u=0,d=null;function p(m){let v=m.isScene===!0?m.background:null;if(v&&v.isTexture){let g=m.backgroundBlurriness>0;v=t.get(v,g)}return v}function f(m,v){m.getRGB(xu,Sp(s)),e.buffers.color.setClear(xu.r,xu.g,xu.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(m,v=1){a.set(m),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,f(a,l)},render:function(m){let v=!1,g=p(m);g===null?f(a,l):g&&g.isColor&&(f(g,1),v=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))},addToRenderList:function(m,v){let g=p(v);g&&(g.isCubeTexture||g.mapping===ta)?(h===void 0&&(h=new Jt(new rn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Gr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,x,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(v.backgroundRotation)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(_0),h.material.toneMapped=Wt.getTransfer(g.colorSpace)!==Qt,c===g&&u===g.version&&d===s.toneMapping||(h.material.needsUpdate=!0,c=g,u=g.version,d=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new Jt(new Rr(2,2),new ti({name:"BackgroundMaterial",uniforms:Gr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=Wt.getTransfer(g.colorSpace)!==Qt,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),c===g&&u===g.version&&d===s.toneMapping||(o.material.needsUpdate=!0,c=g,u=g.version,d=s.toneMapping),o.layers.enableAll(),m.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function dv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=l(null),r=n,a=!1;function o(g){return s.bindVertexArray(g)}function h(g){return s.deleteVertexArray(g)}function l(g){let _=[],x=[],y=[];for(let S=0;S<e;S++)_[S]=0,x[S]=0,y[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:y,object:g,attributes:{},index:null}}function c(){let g=r.newAttributes;for(let _=0,x=g.length;_<x;_++)g[_]=0}function u(g){d(g,0)}function d(g,_){let x=r.newAttributes,y=r.enabledAttributes,S=r.attributeDivisors;x[g]=1,y[g]===0&&(s.enableVertexAttribArray(g),y[g]=1),S[g]!==_&&(s.vertexAttribDivisor(g,_),S[g]=_)}function p(){let g=r.newAttributes,_=r.enabledAttributes;for(let x=0,y=_.length;x<y;x++)_[x]!==g[x]&&(s.disableVertexAttribArray(x),_[x]=0)}function f(g,_,x,y,S,M,w){w===!0?s.vertexAttribIPointer(g,_,x,S,M):s.vertexAttribPointer(g,_,x,y,S,M)}function m(){v(),a=!0,r!==n&&(r=n,o(r.object))}function v(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(g,_,x,y,S){let M=!1,w=(function(D,C,I,U){let O=U.wireframe===!0,V=i[C.id];V===void 0&&(V={},i[C.id]=V);let k=D.isInstancedMesh===!0?D.id:0,G=V[k];G===void 0&&(G={},V[k]=G);let q=G[I.id];q===void 0&&(q={},G[I.id]=q);let N=q[O];return N===void 0&&(N=l(s.createVertexArray()),q[O]=N),N})(g,y,x,_);r!==w&&(r=w,o(r.object)),M=(function(D,C,I,U){let O=r.attributes,V=C.attributes,k=0,G=I.getAttributes();for(let q in G)if(G[q].location>=0){let N=O[q],H=V[q];if(H===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(H=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(H=D.instanceColor)),N===void 0||N.attribute!==H||H&&N.data!==H.data)return!0;k++}return r.attributesNum!==k||r.index!==U})(g,y,x,S),M&&(function(D,C,I,U){let O={},V=C.attributes,k=0,G=I.getAttributes();for(let q in G)if(G[q].location>=0){let N=V[q];N===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(N=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(N=D.instanceColor));let H={};H.attribute=N,N&&N.data&&(H.data=N.data),O[q]=H,k++}r.attributes=O,r.attributesNum=k,r.index=U})(g,y,x,S),S!==null&&t.update(S,s.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(D,C,I,U){c();let O=U.attributes,V=I.getAttributes(),k=C.defaultAttributeValues;for(let G in V){let q=V[G];if(q.location>=0){let N=O[G];if(N===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(N=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(N=D.instanceColor)),N!==void 0){let H=N.normalized,Y=N.itemSize,K=t.get(N);if(K===void 0)continue;let ht=K.buffer,ct=K.type,Q=K.bytesPerElement,ot=ct===s.INT||ct===s.UNSIGNED_INT||N.gpuType===Vo;if(N.isInterleavedBufferAttribute){let at=N.data,pt=at.stride,St=N.offset;if(at.isInstancedInterleavedBuffer){for(let tt=0;tt<q.locationSize;tt++)d(q.location+tt,at.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let tt=0;tt<q.locationSize;tt++)u(q.location+tt);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let tt=0;tt<q.locationSize;tt++)f(q.location+tt,Y/q.locationSize,ct,H,pt*Q,(St+Y/q.locationSize*tt)*Q,ot)}else{if(N.isInstancedBufferAttribute){for(let at=0;at<q.locationSize;at++)d(q.location+at,N.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let at=0;at<q.locationSize;at++)u(q.location+at);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let at=0;at<q.locationSize;at++)f(q.location+at,Y/q.locationSize,ct,H,Y*Q,Y/q.locationSize*at*Q,ot)}}else if(k!==void 0){let H=k[G];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(q.location,H);break;case 3:s.vertexAttrib3fv(q.location,H);break;case 4:s.vertexAttrib4fv(q.location,H);break;default:s.vertexAttrib1fv(q.location,H)}}}}p()})(g,_,x,y),S!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))},reset:m,resetDefaultState:v,dispose:function(){m();for(let g in i){let _=i[g];for(let x in _){let y=_[x];for(let S in y){let M=y[S];for(let w in M)h(M[w].object),delete M[w];delete y[S]}}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let _=i[g.id];for(let x in _){let y=_[x];for(let S in y){let M=y[S];for(let w in M)h(M[w].object),delete M[w];delete y[S]}}delete i[g.id]},releaseStatesOfObject:function(g){for(let _ in i){let x=i[_],y=g.isInstancedMesh===!0?g.id:0,S=x[y];if(S!==void 0){for(let M in S){let w=S[M];for(let D in w)h(w[D].object),delete w[D];delete S[M]}delete x[y],Object.keys(x).length===0&&delete i[_]}}},releaseStatesOfProgram:function(g){for(let _ in i){let x=i[_];for(let y in x){let S=x[y];if(S[g.id]===void 0)continue;let M=S[g.id];for(let w in M)h(M[w].object),delete M[w];delete S[g.id]}}},initAttributes:c,enableAttribute:u,disableUnusedAttributes:p}}function pv(s,t,e){let i;this.setMode=function(n){i=n},this.render=function(n,r){s.drawArrays(i,n,r),e.update(r,i,1)},this.renderInstances=function(n,r,a){a!==0&&(s.drawArraysInstanced(i,n,r,a),e.update(r,i,a))},this.renderMultiDraw=function(n,r,a){if(a===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,n,0,r,0,a);let o=0;for(let h=0;h<a;h++)o+=r[h];e.update(o,i,1)}}function mv(s,t,e,i){let n;function r(c){if(c==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";c="mediump"}return c==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=r(a);o!==a&&(ut("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let h=e.logarithmicDepthBuffer===!0,l=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");return e.reversedDepthBuffer===!0&&l===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let c=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:r,textureFormatReadable:function(c){return c===Qe||i.convert(c)===s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(c){let u=c===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(c!==ai&&i.convert(c)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&c!==Xe&&!u)},precision:a,logarithmicDepthBuffer:h,reversedDepthBuffer:l,maxTextures:s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:s.getParameter(s.MAX_TEXTURE_SIZE),maxCubemapSize:s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:s.getParameter(s.MAX_VERTEX_ATTRIBS),maxVertexUniforms:s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:s.getParameter(s.MAX_VARYING_VECTORS),maxFragmentUniforms:s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:s.getParameter(s.MAX_SAMPLES),samples:s.getParameter(s.SAMPLES)}}function fv(s){let t=this,e=null,i=0,n=!1,r=!1,a=new ci,o=new Bt,h={value:null,needsUpdate:!1};function l(c,u,d,p){let f=c!==null?c.length:0,m=null;if(f!==0){if(m=h.value,p!==!0||m===null){let v=d+4*f,g=u.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<v)&&(m=new Float32Array(v));for(let _=0,x=d;_!==f;++_,x+=4)a.copy(c[_]).applyMatrix4(g,o),a.normal.toArray(m,x),m[x+3]=a.constant}h.value=m,h.needsUpdate=!0}return t.numPlanes=f,t.numIntersection=0,m}this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let d=c.length!==0||u||i!==0||n;return n=u,i=c.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,u){e=l(c,u,0)},this.setState=function(c,u,d){let p=c.clippingPlanes,f=c.clipIntersection,m=c.clipShadows,v=s.get(c);if(!n||p===null||p.length===0||r&&!m)r?l(null):(function(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0})();else{let g=r?0:i,_=4*g,x=v.clippingState||null;h.value=x,x=l(p,u,_,d);for(let y=0;y!==_;++y)x[y]=e[y];v.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}_0.set(-1,0,0,0,1,0,0,0,1);var Yg=[.125,.215,.35,.446,.526,.582],tl=20,el=new qn,Zg=new gt,Lp=null,Dp=0,Np=0,Up=!1,gv=new R,rl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=gv}=r;Lp=this._renderer.getRenderTarget(),Dp=this._renderer.getActiveCubeFace(),Np=this._renderer.getActiveMipmapLevel(),Up=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,n,h,o),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$g(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Lp,Dp,Np),this._renderer.xr.enabled=Up,t.scissorTest=!1,na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bn||t.mapping===Yn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lp=this._renderer.getRenderTarget(),Dp=this._renderer.getActiveCubeFace(),Np=this._renderer.getActiveMipmapLevel(),Up=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ae,minFilter:ae,generateMipmaps:!1,type:Hi,format:Qe,colorSpace:vs,depthBuffer:!1},n=Jg(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jg(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],h=[],l=[],c=a,u=a-4+1+Yg.length;for(let d=0;d<u;d++){let p=Math.pow(2,c);o.push(p);let f=1/p;d>a-4?f=Yg[d-a+4-1]:d===0&&(f=0),h.push(f);let m=1/(p-2),v=-m,g=1+m,_=[v,v,g,v,g,g,v,v,g,g,v,g],x=6,y=6,S=3,M=2,w=1,D=new Float32Array(S*y*x),C=new Float32Array(M*y*x),I=new Float32Array(w*y*x);for(let O=0;O<x;O++){let V=O%3*2/3-1,k=O>2?0:-1,G=[V,k,0,V+2/3,k,0,V+2/3,k+1,0,V,k,0,V+2/3,k+1,0,V,k+1,0];D.set(G,S*y*O),C.set(_,M*y*O);let q=[O,O,O,O,O,O];I.set(q,w*y*O)}let U=new Nt;U.setAttribute("position",new te(D,S)),U.setAttribute("uv",new te(C,M)),U.setAttribute("faceIndex",new te(I,w)),l.push(new Jt(U,null)),c>4&&c--}return{lodMeshes:l,sizeLods:o,sigmas:h}})(r)),this._blurMaterial=(function(a,o,h){let l=new Float32Array(tl),c=new R(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:tl,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/h,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})})(r,t,e),this._ggxMaterial=(function(a,o,h){return new ti({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/h,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Mu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})})(r,t,e)}return n}_compileMaterial(t){let e=new Jt(new Nt,t);this._renderer.compile(e,el)}_sceneToCubeUV(t,e,i,n,r){let a=new Se(90,1,e,i),o=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,u=l.toneMapping;l.getClearColor(Zg),l.toneMapping=Mi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(n),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Jt(new rn,new Fi({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,p=d.material,f=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,f=!0):(p.color.copy(Zg),f=!0);for(let v=0;v<6;v++){let g=v%3;g===0?(a.up.set(0,o[v],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+h[v],r.y,r.z)):g===1?(a.up.set(0,0,o[v]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+h[v],r.z)):(a.up.set(0,o[v],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+h[v]));let _=this._cubeSize;na(n,g*_,v>2?_:0,_,_),l.setRenderTarget(n),f&&l.render(d,a),l.render(t,a)}l.toneMapping=u,l.autoClear=c,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===bn||t.mapping===Yn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=$g()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kg());let r=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r,r.uniforms.envMap.value=t;let o=this._cubeSize;na(e,0,0,3*o,2*o),i.setRenderTarget(e),i.render(a,el)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let n=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let h=a.uniforms,l=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-c*c)*(0+1.25*l),{_lodMax:d}=this,p=this._sizeLods[i],f=3*p*(i>d-4?i-d+4:0),m=4*(this._cubeSize-p);h.envMap.value=t.texture,h.roughness.value=u,h.mipInt.value=d-e,na(r,f,m,3*p,2*p),n.setRenderTarget(r),n.render(o,el),h.envMap.value=r.texture,h.roughness.value=0,h.mipInt.value=d-i,na(t,f,m,3*p,2*p),n.setRenderTarget(t),n.render(o,el)}_blur(t,e,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){let h=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Tt("blur direction must be either latitudinal or longitudinal!");let c=this._lodMeshes[n];c.material=l;let u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,f=r/p,m=isFinite(r)?1+Math.floor(3*f):tl;m>tl&&ut(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);let v=[],g=0;for(let y=0;y<tl;++y){let S=y/f,M=Math.exp(-S*S/2);v.push(M),y===0?g+=M:y<m&&(g+=2*M)}for(let y=0;y<v.length;y++)v[y]=v[y]/g;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-i;let x=this._sizeLods[n];na(e,3*x*(n>_-4?n-_+4:0),4*(this._cubeSize-x),3*x,2*x),h.setRenderTarget(e),h.render(c,el)}};function Jg(s,t,e){let i=new je(s,t,e);return i.texture.mapping=ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function na(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Kg(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function $g(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Mu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var sl=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Gn(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new rn(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Be,blending:Gi});r.uniforms.tEquirect.value=e;let a=new Jt(n,r),o=e.minFilter;return e.minFilter===Si&&(e.minFilter=ae),new Po(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}};function _v(s){let t=new WeakMap,e=new WeakMap,i=null;function n(o,h){return h===zo?o.mapping=bn:h===ko&&(o.mapping=Yn),o}function r(o){let h=o.target;h.removeEventListener("dispose",r);let l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function a(o){let h=o.target;h.removeEventListener("dispose",a);let l=e.get(h);l!==void 0&&(e.delete(h),l.dispose())}return{get:function(o,h=!1){return o==null?null:h?(function(l){if(l&&l.isTexture){let c=l.mapping,u=c===zo||c===ko,d=c===bn||c===Yn;if(u||d){let p=e.get(l),f=p!==void 0?p.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return i===null&&(i=new rl(s)),p=u?i.fromEquirectangular(l,p):i.fromCubemap(l,p),p.texture.pmremVersion=l.pmremVersion,e.set(l,p),p.texture;if(p!==void 0)return p.texture;{let m=l.image;return u&&m&&m.height>0||d&&m&&(function(v){let g=0,_=6;for(let x=0;x<_;x++)v[x]!==void 0&&g++;return g===_})(m)?(i===null&&(i=new rl(s)),p=u?i.fromEquirectangular(l):i.fromCubemap(l),p.texture.pmremVersion=l.pmremVersion,e.set(l,p),l.addEventListener("dispose",a),p.texture):null}}}return l})(o):(function(l){if(l&&l.isTexture){let c=l.mapping;if(c===zo||c===ko){if(t.has(l))return n(t.get(l).texture,l.mapping);{let u=l.image;if(u&&u.height>0){let d=new sl(u.height);return d.fromEquirectangularTexture(s,l),t.set(l,d),l.addEventListener("dispose",r),n(d.texture,l.mapping)}return null}}}return l})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}}}function vv(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ra("WebGLRenderer: "+i+" extension not supported."),n}}}function xv(s,t,e,i){let n={},r=new WeakMap;function a(h){let l=h.target;l.index!==null&&t.remove(l.index);for(let u in l.attributes)t.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete n[l.id];let c=r.get(l);c&&(t.remove(c),r.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function o(h){let l=[],c=h.index,u=h.attributes.position,d=0;if(u===void 0)return;if(c!==null){let m=c.array;d=c.version;for(let v=0,g=m.length;v<g;v+=3){let _=m[v+0],x=m[v+1],y=m[v+2];l.push(_,x,x,y,y,_)}}else{let m=u.array;d=u.version;for(let v=0,g=m.length/3-1;v<g;v+=3){let _=v+0,x=v+1,y=v+2;l.push(_,x,x,y,y,_)}}let p=new(u.count>=65535?ws:Ts)(l,1);p.version=d;let f=r.get(h);f&&t.remove(f),r.set(h,p)}return{get:function(h,l){return n[l.id]===!0||(l.addEventListener("dispose",a),n[l.id]=!0,e.memory.geometries++),l},update:function(h){let l=h.attributes;for(let c in l)t.update(l[c],s.ARRAY_BUFFER)},getWireframeAttribute:function(h){let l=r.get(h);if(l){let c=h.index;c!==null&&l.version<c.version&&o(h)}else o(h);return r.get(h)}}}function yv(s,t,e){let i,n,r;this.setMode=function(a){i=a},this.setIndex=function(a){n=a.type,r=a.bytesPerElement},this.render=function(a,o){s.drawElements(i,o,n,a*r),e.update(o,i,1)},this.renderInstances=function(a,o,h){h!==0&&(s.drawElementsInstanced(i,o,n,a*r,h),e.update(o,i,h))},this.renderMultiDraw=function(a,o,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,o,0,n,a,0,h);let l=0;for(let c=0;c<h;c++)l+=o[c];e.update(l,i,1)}}function Mv(s){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,i,n){switch(t.calls++,i){case s.TRIANGLES:t.triangles+=n*(e/3);break;case s.LINES:t.lines+=n*(e/2);break;case s.LINE_STRIP:t.lines+=n*(e-1);break;case s.LINE_LOOP:t.lines+=n*e;break;case s.POINTS:t.points+=n*e;break;default:Tt("WebGLInfo: Unknown draw mode:",i)}}}}function Sv(s,t,e){let i=new WeakMap,n=new ne;return{update:function(r,a,o){let h=r.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=l!==void 0?l.length:0,u=i.get(a);if(u===void 0||u.count!==c){let D=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),f===!0&&(_=3);let x=a.attributes.position.count*_,y=1;x>t.maxTextureSize&&(y=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*y*4*c),M=new _r(S,x,y,c);M.type=Xe,M.needsUpdate=!0;let w=4*_;for(let C=0;C<c;C++){let I=m[C],U=v[C],O=g[C],V=x*y*4*C;for(let k=0;k<I.count;k++){let G=k*w;d===!0&&(n.fromBufferAttribute(I,k),S[V+G+0]=n.x,S[V+G+1]=n.y,S[V+G+2]=n.z,S[V+G+3]=0),p===!0&&(n.fromBufferAttribute(U,k),S[V+G+4]=n.x,S[V+G+5]=n.y,S[V+G+6]=n.z,S[V+G+7]=0),f===!0&&(n.fromBufferAttribute(O,k),S[V+G+8]=n.x,S[V+G+9]=n.y,S[V+G+10]=n.z,S[V+G+11]=O.itemSize===4?n.w:1)}}u={count:c,texture:M,size:new rt(x,y)},i.set(a,u),a.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let d=0;for(let f=0;f<h.length;f++)d+=h[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",h)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}}}function bv(s,t,e,i,n){let r=new WeakMap;function a(o){let h=o.target;h.removeEventListener("dispose",a),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:function(o){let h=n.render.frame,l=o.geometry,c=t.get(o,l);if(r.get(c)!==h&&(t.update(c),r.set(c,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),r.get(o)!==h&&(e.update(o.instanceMatrix,s.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,s.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let u=o.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return c},dispose:function(){r=new WeakMap}}}var Tv={[wc]:"LINEAR_TONE_MAPPING",[Ec]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Cc]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function wv(s,t,e,i,n){let r=new je(t,e,{type:s,depthBuffer:i,stencilBuffer:n,depthTexture:i?new nn(t,e):void 0}),a=new je(t,e,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),o=new Nt;o.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new vt([0,2,0,0,2,0],2));let h=new ks({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new Jt(o,h),c=new qn(-1,1,1,-1,0,1),u,d=null,p=null,f=!1,m=null,v=[],g=!1;this.setSize=function(_,x){r.setSize(_,x),a.setSize(_,x);for(let y=0;y<v.length;y++){let S=v[y];S.setSize&&S.setSize(_,x)}},this.setEffects=function(_){v=_,g=v.length>0&&v[0].isRenderPass===!0;let x=r.width,y=r.height;for(let S=0;S<v.length;S++){let M=v[S];M.setSize&&M.setSize(x,y)}},this.begin=function(_,x){if(f||_.toneMapping===Mi&&v.length===0)return!1;if(m=x,x!==null){let y=x.width,S=x.height;r.width===y&&r.height===S||this.setSize(y,S)}return g===!1&&_.setRenderTarget(r),u=_.toneMapping,_.toneMapping=Mi,!0},this.hasRenderPass=function(){return g},this.end=function(_,x){_.toneMapping=u,f=!0;let y=r,S=a;for(let M=0;M<v.length;M++){let w=v[M];if(w.enabled!==!1&&(w.render(_,S,y,x),w.needsSwap!==!1)){let D=y;y=S,S=D}}if(d!==_.outputColorSpace||p!==_.toneMapping){d=_.outputColorSpace,p=_.toneMapping,h.defines={},Wt.getTransfer(d)===Qt&&(h.defines.SRGB_TRANSFER="");let M=Tv[p];M&&(h.defines[M]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,_.setRenderTarget(m),_.render(l,c),m=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),h.dispose()}}var v0=new me,Bp=new nn(1,1),x0=new _r,y0=new vr,M0=new Gn,Qg=[],t0=[],e0=new Float32Array(16),i0=new Float32Array(9),n0=new Float32Array(4);function sa(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Qg[n];if(r===void 0&&(r=new Float32Array(n),Qg[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Re(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Su(s,t){let e=t0[t];e===void 0&&(e=new Int32Array(t),t0[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Ev(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Av(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function Cv(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function Rv(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function Pv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;n0.set(i),s.uniformMatrix2fv(this.addr,!1,n0),Pe(e,i)}}function Iv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;i0.set(i),s.uniformMatrix3fv(this.addr,!1,i0),Pe(e,i)}}function Lv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;e0.set(i),s.uniformMatrix4fv(this.addr,!1,e0),Pe(e,i)}}function Dv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Nv(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function Uv(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function Ov(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function Fv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Bv(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function zv(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function kv(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function Gv(s,t,e){let i=this.cache,n=e.allocateTextureUnit(),r;i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),this.type===s.SAMPLER_2D_SHADOW?(Bp.compareFunction=e.isReversedDepthBuffer()?Qo:$o,r=Bp):r=v0,e.setTexture2D(t||r,n)}function Vv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||y0,n)}function Hv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||M0,n)}function Wv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||x0,n)}function Xv(s,t){s.uniform1fv(this.addr,t)}function jv(s,t){let e=sa(t,this.size,2);s.uniform2fv(this.addr,e)}function qv(s,t){let e=sa(t,this.size,3);s.uniform3fv(this.addr,e)}function Yv(s,t){let e=sa(t,this.size,4);s.uniform4fv(this.addr,e)}function Zv(s,t){let e=sa(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Jv(s,t){let e=sa(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Kv(s,t){let e=sa(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function $v(s,t){s.uniform1iv(this.addr,t)}function Qv(s,t){s.uniform2iv(this.addr,t)}function t1(s,t){s.uniform3iv(this.addr,t)}function e1(s,t){s.uniform4iv(this.addr,t)}function i1(s,t){s.uniform1uiv(this.addr,t)}function n1(s,t){s.uniform2uiv(this.addr,t)}function r1(s,t){s.uniform3uiv(this.addr,t)}function s1(s,t){s.uniform4uiv(this.addr,t)}function a1(s,t,e){let i=this.cache,n=t.length,r=Su(e,n),a;Re(i,r)||(s.uniform1iv(this.addr,r),Pe(i,r)),a=this.type===s.SAMPLER_2D_SHADOW?Bp:v0;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function o1(s,t,e){let i=this.cache,n=t.length,r=Su(e,n);Re(i,r)||(s.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||y0,r[a])}function l1(s,t,e){let i=this.cache,n=t.length,r=Su(e,n);Re(i,r)||(s.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||M0,r[a])}function h1(s,t,e){let i=this.cache,n=t.length,r=Su(e,n);Re(i,r)||(s.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||x0,r[a])}var zp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=(function(n){switch(n){case 5126:return Ev;case 35664:return Av;case 35665:return Cv;case 35666:return Rv;case 35674:return Pv;case 35675:return Iv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Nv;case 35668:case 35672:return Uv;case 35669:case 35673:return Ov;case 5125:return Fv;case 36294:return Bv;case 36295:return zv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Wv}})(e.type)}},kp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(n){switch(n){case 5126:return Xv;case 35664:return jv;case 35665:return qv;case 35666:return Yv;case 35674:return Zv;case 35675:return Jv;case 35676:return Kv;case 5124:case 35670:return $v;case 35667:case 35671:return Qv;case 35668:case 35672:return t1;case 35669:case 35673:return e1;case 5125:return i1;case 36294:return n1;case 36295:return r1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return h1}})(e.type)}},Gp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Op=/(\w+)(\])?(\[|\.)?/g;function r0(s,t){s.seq.push(t),s.map[t.id]=t}function c1(s,t,e){let i=s.name,n=i.length;for(Op.lastIndex=0;;){let r=Op.exec(i),a=Op.lastIndex,o=r[1],h=r[2]==="]",l=r[3];if(h&&(o|=0),l===void 0||l==="["&&a+2===n){r0(e,l===void 0?new zp(o,s,t):new kp(o,s,t));break}{let c=e.map[o];c===void 0&&(c=new Gp(o),r0(e,c)),e=c}}}var ra=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a);c1(o,t.getUniformLocation(e,o.name),this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=i[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function s0(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var u1=0,a0=new Bt;function o0(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=(s.getShaderInfoLog(t)||"").trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+(function(o,h){let l=o.split(`
`),c=[],u=Math.max(h-6,0),d=Math.min(h+6,l.length);for(let p=u;p<d;p++){let f=p+1;c.push(`${f===h?">":" "} ${f}: ${l[p]}`)}return c.join(`
`)})(s.getShaderSource(t),a)}return n}function d1(s,t){let e=(function(i){Wt._getMatrix(a0,Wt.workingColorSpace,i);let n=`mat3( ${a0.elements.map(r=>r.toFixed(4))} )`;switch(Wt.getTransfer(i)){case xs:return[n,"LinearTransferOETF"];case Qt:return[n,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var p1={[wc]:"Linear",[Ec]:"Reinhard",[Ac]:"Cineon",[Cc]:"ACESFilmic",[Pc]:"AgX",[Ic]:"Neutral",[Rc]:"Custom"};function m1(s,t){let e=p1[t];return e===void 0?(ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yu=new R;function f1(){return Wt.getLuminanceCoefficients(yu),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${yu.x.toFixed(4)}, ${yu.y.toFixed(4)}, ${yu.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function il(s){return s!==""}function l0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function h0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vp(s){return s.replace(g1,v1)}var _1=new Map;function v1(s,t){let e=Vt[t];if(e===void 0){let i=_1.get(t);if(i===void 0)throw new Error("Can not resolve #include <"+t+">");e=Vt[i],ut('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i)}return Vp(e)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c0(s){return s.replace(x1,y1)}function y1(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function u0(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var M1={[Js]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"},S1={[bn]:"ENVMAP_TYPE_CUBE",[Yn]:"ENVMAP_TYPE_CUBE",[ta]:"ENVMAP_TYPE_CUBE_UV"},b1={[Yn]:"ENVMAP_MODE_REFRACTION"},T1={[sp]:"ENVMAP_BLENDING_MULTIPLY",[ap]:"ENVMAP_BLENDING_MIX",[op]:"ENVMAP_BLENDING_ADD"};function w1(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=(function(U){return M1[U.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),l=(function(U){return U.envMap===!1?"ENVMAP_TYPE_CUBE":S1[U.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),c=(function(U){return U.envMap===!1?"ENVMAP_MODE_REFLECTION":b1[U.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),u=(function(U){return U.envMap===!1?"ENVMAP_BLENDING_NONE":T1[U.combine]||"ENVMAP_BLENDING_NONE"})(e),d=(function(U){let O=U.envMapCubeUVHeight;if(O===null)return null;let V=Math.log2(O)-2,k=1/O;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:k,maxMip:V}})(e),p=(function(U){return[U.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",U.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)})(e),f=(function(U){let O=[];for(let V in U){let k=U[V];k!==!1&&O.push("#define "+V+" "+k)}return O.join(`
`)})(r),m=n.createProgram(),v,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(il).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(il).join(`
`),g.length>0&&(g+=`
`)):(v=[u0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),g=[u0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?m1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,d1("linearToOutputTexel",e.outputColorSpace),f1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(il).join(`
`)),a=Vp(a),a=l0(a,e),a=h0(a,e),o=Vp(o),o=l0(o,e),o=h0(o,e),a=c0(a),o=c0(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=_+v+a,y=_+g+o,S=s0(n,n.VERTEX_SHADER,x),M=s0(n,n.FRAGMENT_SHADER,y);function w(U){if(s.debug.checkShaderErrors){let O=n.getProgramInfoLog(m)||"",V=n.getShaderInfoLog(S)||"",k=n.getShaderInfoLog(M)||"",G=O.trim(),q=V.trim(),N=k.trim(),H=!0,Y=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,S,M);else{let K=o0(n,S,"vertex"),ht=o0(n,M,"fragment");Tt("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+G+`
`+K+`
`+ht)}else G!==""?ut("WebGLProgram: Program Info Log:",G):q!==""&&N!==""||(Y=!1);Y&&(U.diagnostics={runnable:H,programLog:G,vertexShader:{log:q,prefix:v},fragmentShader:{log:N,prefix:g}})}n.deleteShader(S),n.deleteShader(M),D=new ra(n,m),C=(function(O,V){let k={},G=O.getProgramParameter(V,O.ACTIVE_ATTRIBUTES);for(let q=0;q<G;q++){let N=O.getActiveAttrib(V,q),H=N.name,Y=1;N.type===O.FLOAT_MAT2&&(Y=2),N.type===O.FLOAT_MAT3&&(Y=3),N.type===O.FLOAT_MAT4&&(Y=4),k[H]={type:N.type,location:O.getAttribLocation(V,H),locationSize:Y}}return k})(n,m)}let D,C;n.attachShader(m,S),n.attachShader(m,M),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m),this.getUniforms=function(){return D===void 0&&w(this),D},this.getAttributes=function(){return C===void 0&&w(this),C};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(m,37297)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=M,this}var E1=0,Hp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wp(t),e.set(t,i)),i}},Wp=class{constructor(t){this.id=E1++,this.code=t,this.usedTimes=0}};function A1(s,t,e,i,n,r){let a=new xr,o=new Hp,h=new Set,l=[],c=new Map,u=i.logarithmicDepthBuffer,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return h.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,g,_,x,y){let S=_.fog,M=x.geometry,w=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?_.environment:null,D=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,C=t.get(m.envMap||w,D),I=C&&C.mapping===ta?C.image.height:null,U=p[m.type];m.precision!==null&&(d=i.getMaxPrecision(m.precision),d!==m.precision&&ut("WebGLProgram.getParameters:",m.precision,"not supported, using",d,"instead."));let O=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,V=O!==void 0?O.length:0,k,G,q,N,H=0;if(M.morphAttributes.position!==void 0&&(H=1),M.morphAttributes.normal!==void 0&&(H=2),M.morphAttributes.color!==void 0&&(H=3),U){let ei=Wi[U];k=ei.vertexShader,G=ei.fragmentShader}else k=m.vertexShader,G=m.fragmentShader,o.update(m),q=o.getVertexShaderID(m),N=o.getFragmentShaderID(m);let Y=s.getRenderTarget(),K=s.state.buffers.depth.getReversed(),ht=x.isInstancedMesh===!0,ct=x.isBatchedMesh===!0,Q=!!m.map,ot=!!m.matcap,at=!!C,pt=!!m.aoMap,St=!!m.lightMap,tt=!!m.bumpMap,P=!!m.normalMap,T=!!m.displacementMap,L=!!m.emissiveMap,z=!!m.metalnessMap,b=!!m.roughnessMap,F=m.anisotropy>0,B=m.clearcoat>0,E=m.dispersion>0,X=m.iridescence>0,Z=m.sheen>0,$=m.transmission>0,lt=F&&!!m.anisotropyMap,yt=B&&!!m.clearcoatMap,et=B&&!!m.clearcoatNormalMap,bt=B&&!!m.clearcoatRoughnessMap,_t=X&&!!m.iridescenceMap,Mt=X&&!!m.iridescenceThicknessMap,mt=Z&&!!m.sheenColorMap,Ct=Z&&!!m.sheenRoughnessMap,Xt=!!m.specularMap,oe=!!m.specularColorMap,Kt=!!m.specularIntensityMap,le=$&&!!m.transmissionMap,Ze=$&&!!m.thicknessMap,Rt=!!m.gradientMap,Ht=!!m.alphaMap,Ut=m.alphaTest>0,se=!!m.alphaHash,ze=!!m.extensions,ji=Mi;m.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(ji=s.toneMapping));let fi={shaderID:U,shaderType:m.type,shaderName:m.name,vertexShader:k,fragmentShader:G,defines:m.defines,customVertexShaderID:q,customFragmentShaderID:N,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:d,batching:ct,batchingColor:ct&&x._colorsTexture!==null,instancing:ht,instancingColor:ht&&x.instanceColor!==null,instancingMorph:ht&&x.morphTexture!==null,outputColorSpace:Y===null?s.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Q,matcap:ot,envMap:at,envMapMode:at&&C.mapping,envMapCubeUVHeight:I,aoMap:pt,lightMap:St,bumpMap:tt,normalMap:P,displacementMap:T,emissiveMap:L,normalMapObjectSpace:P&&m.normalMapType===pp,normalMapTangentSpace:P&&m.normalMapType===fu,packedNormalMap:P&&m.normalMapType===fu&&(we=m.normalMap.format,we===Jn||we===Jo||we===Ko),metalnessMap:z,roughnessMap:b,anisotropy:F,anisotropyMap:lt,clearcoat:B,clearcoatMap:yt,clearcoatNormalMap:et,clearcoatRoughnessMap:bt,dispersion:E,iridescence:X,iridescenceMap:_t,iridescenceThicknessMap:Mt,sheen:Z,sheenColorMap:mt,sheenRoughnessMap:Ct,specularMap:Xt,specularColorMap:oe,specularIntensityMap:Kt,transmission:$,transmissionMap:le,thicknessMap:Ze,gradientMap:Rt,opaque:m.transparent===!1&&m.blending===Ks&&m.alphaToCoverage===!1,alphaMap:Ht,alphaTest:Ut,alphaHash:se,combine:m.combine,mapUv:Q&&f(m.map.channel),aoMapUv:pt&&f(m.aoMap.channel),lightMapUv:St&&f(m.lightMap.channel),bumpMapUv:tt&&f(m.bumpMap.channel),normalMapUv:P&&f(m.normalMap.channel),displacementMapUv:T&&f(m.displacementMap.channel),emissiveMapUv:L&&f(m.emissiveMap.channel),metalnessMapUv:z&&f(m.metalnessMap.channel),roughnessMapUv:b&&f(m.roughnessMap.channel),anisotropyMapUv:lt&&f(m.anisotropyMap.channel),clearcoatMapUv:yt&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:et&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&f(m.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&f(m.sheenRoughnessMap.channel),specularMapUv:Xt&&f(m.specularMap.channel),specularColorMapUv:oe&&f(m.specularColorMap.channel),specularIntensityMapUv:Kt&&f(m.specularIntensityMap.channel),transmissionMapUv:le&&f(m.transmissionMap.channel),thicknessMapUv:Ze&&f(m.thicknessMap.channel),alphaMapUv:Ht&&f(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(P||F),vertexNormals:!!M.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!M.attributes.uv&&(Q||Ht),fog:!!S,useFog:m.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||M.attributes.normal===void 0&&P===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:x.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:H,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:y.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&g.length>0,shadowMapType:s.shadowMap.type,toneMapping:ji,decodeVideoTexture:Q&&m.map.isVideoTexture===!0&&Wt.getTransfer(m.map.colorSpace)===Qt,decodeVideoTextureEmissive:L&&m.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(m.emissiveMap.colorSpace)===Qt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ki,flipSided:m.side===Be,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ze&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&m.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};var we;return fi.vertexUv1s=h.has(1),fi.vertexUv2s=h.has(2),fi.vertexUv3s=h.has(3),h.clear(),fi},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let g in m.defines)v.push(g),v.push(m.defines[g]);return m.isRawShaderMaterial===!1&&((function(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapCubeUVHeight),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.morphAttributeCount),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbes),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)})(v,m),(function(g,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),g.push(a.mask)})(v,m),v.push(s.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=p[m.type],g;if(v){let _=Wi[v];g=bp.clone(_.uniforms)}else g=m.uniforms;return g},acquireProgram:function(m,v){let g=c.get(v);return g!==void 0?++g.usedTimes:(g=new w1(s,v,m,n),l.push(g),c.set(v,g)),g},releaseProgram:function(m){if(--m.usedTimes===0){let v=l.indexOf(m);l[v]=l[l.length-1],l.pop(),c.delete(m.cacheKey),m.destroy()}},releaseShaderCache:function(m){o.remove(m)},programs:l,dispose:function(){o.dispose()}}}function C1(){let s=new WeakMap;return{has:function(t){return s.has(t)},get:function(t){let e=s.get(t);return e===void 0&&(e={},s.set(t,e)),e},remove:function(t){s.delete(t)},update:function(t,e,i){s.get(t)[e]=i},dispose:function(){s=new WeakMap}}}function R1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function d0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function p0(){let s=[],t=0,e=[],i=[],n=[];function r(o){let h=0;return o.isInstancedMesh&&(h+=2),o.isSkinnedMesh&&(h+=1),h}function a(o,h,l,c,u,d){let p=s[t];return p===void 0?(p={id:o.id,object:o,geometry:h,material:l,materialVariant:r(o),groupOrder:c,renderOrder:o.renderOrder,z:u,group:d},s[t]=p):(p.id=o.id,p.object=o,p.geometry=h,p.material=l,p.materialVariant=r(o),p.groupOrder=c,p.renderOrder=o.renderOrder,p.z=u,p.group=d),t++,p}return{opaque:e,transmissive:i,transparent:n,init:function(){t=0,e.length=0,i.length=0,n.length=0},push:function(o,h,l,c,u,d){let p=a(o,h,l,c,u,d);l.transmission>0?i.push(p):l.transparent===!0?n.push(p):e.push(p)},unshift:function(o,h,l,c,u,d){let p=a(o,h,l,c,u,d);l.transmission>0?i.unshift(p):l.transparent===!0?n.unshift(p):e.unshift(p)},finish:function(){for(let o=t,h=s.length;o<h;o++){let l=s[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,h){e.length>1&&e.sort(o||R1),i.length>1&&i.sort(h||d0),n.length>1&&n.sort(h||d0)}}}function P1(){let s=new WeakMap;return{get:function(t,e){let i=s.get(t),n;return i===void 0?(n=new p0,s.set(t,[n])):e>=i.length?(n=new p0,i.push(n)):n=i[e],n},dispose:function(){s=new WeakMap}}}function I1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new gt};break;case"SpotLight":e={position:new R,direction:new R,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new R,halfWidth:new R,halfHeight:new R}}return s[t.id]=e,e}}}var L1=0;function D1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function N1(s){let t=new I1,e=(function(){let o={};return{get:function(h){if(o[h.id]!==void 0)return o[h.id];let l;switch(h.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3}}return o[h.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new R);let n=new R,r=new Lt,a=new Lt;return{setup:function(o){let h=0,l=0,c=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let u=0,d=0,p=0,f=0,m=0,v=0,g=0,_=0,x=0,y=0,S=0;o.sort(D1);for(let w=0,D=o.length;w<D;w++){let C=o[w],I=C.color,U=C.intensity,O=C.distance,V=null;if(C.shadow&&C.shadow.map&&(V=C.shadow.map.texture.format===Jn?C.shadow.map.texture:C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=I.r*U,l+=I.g*U,c+=I.b*U;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],U);S++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,q=e.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.directionalShadow[u]=q,i.directionalShadowMap[u]=V,i.directionalShadowMatrix[u]=C.shadow.matrix,v++}i.directional[u]=k,u++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(I).multiplyScalar(U),k.distance=O,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[p]=k;let G=C.shadow;if(C.map&&(i.spotLightMap[x]=C.map,x++,G.updateMatrices(C),C.castShadow&&y++),i.spotLightMatrix[p]=G.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.spotShadow[p]=q,i.spotShadowMap[p]=V,_++}p++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(I).multiplyScalar(U),k.halfWidth.set(.5*C.width,0,0),k.halfHeight.set(0,.5*C.height,0),i.rectArea[f]=k,f++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let G=C.shadow,q=e.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,i.pointShadow[d]=q,i.pointShadowMap[d]=V,i.pointShadowMatrix[d]=C.shadow.matrix,g++}i.point[d]=k,d++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(U),k.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[m]=k,m++}}f>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=l,i.ambient[2]=c;let M=i.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===p&&M.rectAreaLength===f&&M.hemiLength===m&&M.numDirectionalShadows===v&&M.numPointShadows===g&&M.numSpotShadows===_&&M.numSpotMaps===x&&M.numLightProbes===S||(i.directional.length=u,i.spot.length=p,i.rectArea.length=f,i.point.length=d,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=S,M.directionalLength=u,M.pointLength=d,M.spotLength=p,M.rectAreaLength=f,M.hemiLength=m,M.numDirectionalShadows=v,M.numPointShadows=g,M.numSpotShadows=_,M.numSpotMaps=x,M.numLightProbes=S,i.version=L1++)},setupView:function(o,h){let l=0,c=0,u=0,d=0,p=0,f=h.matrixWorldInverse;for(let m=0,v=o.length;m<v;m++){let g=o[m];if(g.isDirectionalLight){let _=i.directional[l];_.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(f),l++}else if(g.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(f),u++}else if(g.isRectAreaLight){let _=i.rectArea[d];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),a.identity(),r.copy(g.matrixWorld),r.premultiply(f),a.extractRotation(r),_.halfWidth.set(.5*g.width,0,0),_.halfHeight.set(0,.5*g.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let _=i.point[c];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),c++}else if(g.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(f),p++}}},state:i}}function m0(s){let t=new N1(s),e=[],i=[],n=[],r={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(a){r.camera=a,e.length=0,i.length=0,n.length=0},state:r,setupLights:function(){t.setup(e)},setupLightsView:function(a){t.setupView(e,a)},pushLight:function(a){e.push(a)},pushShadow:function(a){i.push(a)},pushLightProbeGrid:function(a){n.push(a)}}}function U1(s){let t=new WeakMap;return{get:function(e,i=0){let n=t.get(e),r;return n===void 0?(r=new m0(s),t.set(e,[r])):i>=n.length?(r=new m0(s),n.push(r)):r=n[i],r},dispose:function(){t=new WeakMap}}}var O1=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],F1=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],f0=new Lt,nl=new R,Fp=new R;function B1(s,t,e){let i=new _n,n=new rt,r=new rt,a=new ne,o=new Gs,h=new Vs,l={},c=e.maxTextureSize,u={[Fr]:Be,[Be]:Fr,[ki]:ki},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Nt;f.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Jt(f,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let g=this.type;function _(M,w){let D=t.update(m);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new je(n.x,n.y,{format:Jn,type:Hi})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(w,null,D,d,m,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(w,null,D,p,m,null)}function x(M,w,D,C){let I=null,U=D.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)I=U;else if(I=D.isPointLight===!0?h:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let O=I.uuid,V=w.uuid,k=l[O];k===void 0&&(k={},l[O]=k);let G=k[V];G===void 0&&(G=I.clone(),k[V]=G,w.addEventListener("dispose",S)),I=G}return I.visible=w.visible,I.wireframe=w.wireframe,I.side=C===Or?w.shadowSide!==null?w.shadowSide:w.side:w.shadowSide!==null?w.shadowSide:u[w.side],I.alphaMap=w.alphaMap,I.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,I.map=w.map,I.clipShadows=w.clipShadows,I.clippingPlanes=w.clippingPlanes,I.clipIntersection=w.clipIntersection,I.displacementMap=w.displacementMap,I.displacementScale=w.displacementScale,I.displacementBias=w.displacementBias,I.wireframeLinewidth=w.wireframeLinewidth,I.linewidth=w.linewidth,D.isPointLight===!0&&I.isMeshDistanceMaterial===!0&&(s.properties.get(I).light=D),I}function y(M,w,D,C,I){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Or)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,M.matrixWorld);let O=t.update(M),V=M.material;if(Array.isArray(V)){let k=O.groups;for(let G=0,q=k.length;G<q;G++){let N=k[G],H=V[N.materialIndex];if(H&&H.visible){let Y=x(M,H,C,I);M.onBeforeShadow(s,M,w,D,O,Y,N),s.renderBufferDirect(D,null,O,Y,M,N),M.onAfterShadow(s,M,w,D,O,Y,N)}}}else if(V.visible){let k=x(M,V,C,I);M.onBeforeShadow(s,M,w,D,O,k,null),s.renderBufferDirect(D,null,O,k,M,null),M.onAfterShadow(s,M,w,D,O,k,null)}}let U=M.children;for(let O=0,V=U.length;O<V;O++)y(U[O],w,D,C,I)}function S(M){M.target.removeEventListener("dispose",S);for(let w in l){let D=l[w],C=M.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}this.render=function(M,w,D){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;this.type===Gd&&(ut("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Js);let C=s.getRenderTarget(),I=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Gi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=g!==this.type;V&&w.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=M.length;k<G;k++){let q=M[k],N=q.shadow;if(N===void 0){ut("WebGLShadowMap:",q,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;n.copy(N.mapSize);let H=N.getFrameExtents();n.multiply(H),r.copy(N.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/H.x),n.x=r.x*H.x,N.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/H.y),n.y=r.y*H.y,N.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(N.camera._reversedDepth=Y,N.map===null||V===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Or){if(q.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new je(n.x,n.y,{format:Jn,type:Hi,minFilter:ae,magFilter:ae,generateMipmaps:!1}),N.map.texture.name=q.name+".shadowMap",N.map.depthTexture=new nn(n.x,n.y,Xe),N.map.depthTexture.name=q.name+".shadowMapDepth",N.map.depthTexture.format=Tn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=We,N.map.depthTexture.magFilter=We}else q.isPointLight?(N.map=new sl(n.x),N.map.depthTexture=new Va(n.x,Vi)):(N.map=new je(n.x,n.y),N.map.depthTexture=new nn(n.x,n.y,Vi)),N.map.depthTexture.name=q.name+".shadowMap",N.map.depthTexture.format=Tn,this.type===Js?(N.map.depthTexture.compareFunction=Y?Qo:$o,N.map.depthTexture.minFilter=ae,N.map.depthTexture.magFilter=ae):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=We,N.map.depthTexture.magFilter=We);N.camera.updateProjectionMatrix()}let K=N.map.isWebGLCubeRenderTarget?6:1;for(let ht=0;ht<K;ht++){if(N.map.isWebGLCubeRenderTarget)s.setRenderTarget(N.map,ht),s.clear();else{ht===0&&(s.setRenderTarget(N.map),s.clear());let ct=N.getViewport(ht);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),O.viewport(a)}if(q.isPointLight){let ct=N.camera,Q=N.matrix,ot=q.distance||ct.far;ot!==ct.far&&(ct.far=ot,ct.updateProjectionMatrix()),nl.setFromMatrixPosition(q.matrixWorld),ct.position.copy(nl),Fp.copy(ct.position),Fp.add(O1[ht]),ct.up.copy(F1[ht]),ct.lookAt(Fp),ct.updateMatrixWorld(),Q.makeTranslation(-nl.x,-nl.y,-nl.z),f0.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),N._frustum.setFromProjectionMatrix(f0,ct.coordinateSystem,ct.reversedDepth)}else N.updateMatrices(q);i=N.getFrustum(),y(w,D,N.camera,q,this.type)}N.isPointLightShadow!==!0&&this.type===Or&&_(N,D),N.needsUpdate=!1}g=this.type,v.needsUpdate=!1,s.setRenderTarget(C,I,U)}}function z1(s,t){let e=new function(){let b=!1,F=new ne,B=null,E=new ne(0,0,0,0);return{setMask:function(X){B===X||b||(s.colorMask(X,X,X,X),B=X)},setLocked:function(X){b=X},setClear:function(X,Z,$,lt,yt){yt===!0&&(X*=lt,Z*=lt,$*=lt),F.set(X,Z,$,lt),E.equals(F)===!1&&(s.clearColor(X,Z,$,lt),E.copy(F))},reset:function(){b=!1,B=null,E.set(-1,0,0,0)}}},i=new function(){let b=!1,F=!1,B=null,E=null,X=null;return{setReversed:function(Z){if(F!==Z){let $=t.get("EXT_clip_control");Z?$.clipControlEXT($.LOWER_LEFT_EXT,$.ZERO_TO_ONE_EXT):$.clipControlEXT($.LOWER_LEFT_EXT,$.NEGATIVE_ONE_TO_ONE_EXT),F=Z;let lt=X;X=null,this.setClear(lt)}},getReversed:function(){return F},setTest:function(Z){Z?at(s.DEPTH_TEST):pt(s.DEPTH_TEST)},setMask:function(Z){B===Z||b||(s.depthMask(Z),B=Z)},setFunc:function(Z){if(F&&(Z=kg[Z]),E!==Z){switch(Z){case vc:s.depthFunc(s.NEVER);break;case xc:s.depthFunc(s.ALWAYS);break;case yc:s.depthFunc(s.LESS);break;case Fo:s.depthFunc(s.LEQUAL);break;case Mc:s.depthFunc(s.EQUAL);break;case Sc:s.depthFunc(s.GEQUAL);break;case bc:s.depthFunc(s.GREATER);break;case Tc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}E=Z}},setLocked:function(Z){b=Z},setClear:function(Z){X!==Z&&(X=Z,F&&(Z=1-Z),s.clearDepth(Z))},reset:function(){b=!1,B=null,E=null,X=null,F=!1}}},n=new function(){let b=!1,F=null,B=null,E=null,X=null,Z=null,$=null,lt=null,yt=null;return{setTest:function(et){b||(et?at(s.STENCIL_TEST):pt(s.STENCIL_TEST))},setMask:function(et){F===et||b||(s.stencilMask(et),F=et)},setFunc:function(et,bt,_t){B===et&&E===bt&&X===_t||(s.stencilFunc(et,bt,_t),B=et,E=bt,X=_t)},setOp:function(et,bt,_t){Z===et&&$===bt&&lt===_t||(s.stencilOp(et,bt,_t),Z=et,$=bt,lt=_t)},setLocked:function(et){b=et},setClear:function(et){yt!==et&&(s.clearStencil(et),yt=et)},reset:function(){b=!1,F=null,B=null,E=null,X=null,Z=null,$=null,lt=null,yt=null}}},r=new WeakMap,a=new WeakMap,o={},h={},l={},c=new WeakMap,u=[],d=null,p=!1,f=null,m=null,v=null,g=null,_=null,x=null,y=null,S=new gt(0,0,0),M=0,w=!1,D=null,C=null,I=null,U=null,O=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,G=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=G>=1):q.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=G>=2);let N=null,H={},Y=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),ht=new ne().fromArray(Y),ct=new ne().fromArray(K);function Q(b,F,B,E){let X=new Uint8Array(4),Z=s.createTexture();s.bindTexture(b,Z),s.texParameteri(b,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(b,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $=0;$<B;$++)b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY?s.texImage3D(F,0,s.RGBA,1,1,E,0,s.RGBA,s.UNSIGNED_BYTE,X):s.texImage2D(F+$,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,X);return Z}let ot={};function at(b){o[b]!==!0&&(s.enable(b),o[b]=!0)}function pt(b){o[b]!==!1&&(s.disable(b),o[b]=!1)}ot[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),ot[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ot[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),e.setClear(0,0,0,1),i.setClear(1),n.setClear(0),at(s.DEPTH_TEST),i.setFunc(Fo),T(!1),L(mc),at(s.CULL_FACE),P(Gi);let St={[Br]:s.FUNC_ADD,[Vd]:s.FUNC_SUBTRACT,[Hd]:s.FUNC_REVERSE_SUBTRACT};St[Wd]=s.MIN,St[Xd]=s.MAX;let tt={[$s]:s.ZERO,[Qs]:s.ONE,[jd]:s.SRC_COLOR,[Yd]:s.SRC_ALPHA,[tp]:s.SRC_ALPHA_SATURATE,[$d]:s.DST_COLOR,[Jd]:s.DST_ALPHA,[qd]:s.ONE_MINUS_SRC_COLOR,[Zd]:s.ONE_MINUS_SRC_ALPHA,[Qd]:s.ONE_MINUS_DST_COLOR,[Kd]:s.ONE_MINUS_DST_ALPHA,[ep]:s.CONSTANT_COLOR,[ip]:s.ONE_MINUS_CONSTANT_COLOR,[np]:s.CONSTANT_ALPHA,[rp]:s.ONE_MINUS_CONSTANT_ALPHA};function P(b,F,B,E,X,Z,$,lt,yt,et){if(b!==Gi){if(p===!1&&(at(s.BLEND),p=!0),b===Oo)X=X||F,Z=Z||B,$=$||E,F===m&&X===_||(s.blendEquationSeparate(St[F],St[X]),m=F,_=X),B===v&&E===g&&Z===x&&$===y||(s.blendFuncSeparate(tt[B],tt[E],tt[Z],tt[$]),v=B,g=E,x=Z,y=$),lt.equals(S)!==!1&&yt===M||(s.blendColor(lt.r,lt.g,lt.b,yt),S.copy(lt),M=yt),f=b,w=!1;else if(b!==f||et!==w){if(m===Br&&_===Br||(s.blendEquation(s.FUNC_ADD),m=Br,_=Br),et)switch(b){case Ks:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fc:s.blendFunc(s.ONE,s.ONE);break;case gc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _c:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Tt("WebGLState: Invalid blending: ",b)}else switch(b){case Ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gc:Tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:Tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Tt("WebGLState: Invalid blending: ",b)}v=null,g=null,x=null,y=null,S.set(0,0,0),M=0,f=b,w=et}}else p===!0&&(pt(s.BLEND),p=!1)}function T(b){D!==b&&(b?s.frontFace(s.CW):s.frontFace(s.CCW),D=b)}function L(b){b!==zd?(at(s.CULL_FACE),b!==C&&(b===mc?s.cullFace(s.BACK):b===kd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pt(s.CULL_FACE),C=b}function z(b,F,B){b?(at(s.POLYGON_OFFSET_FILL),U===F&&O===B||(U=F,O=B,i.getReversed()&&(F=-F),s.polygonOffset(F,B))):pt(s.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:i,stencil:n},enable:at,disable:pt,bindFramebuffer:function(b,F){return l[b]!==F&&(s.bindFramebuffer(b,F),l[b]=F,b===s.DRAW_FRAMEBUFFER&&(l[s.FRAMEBUFFER]=F),b===s.FRAMEBUFFER&&(l[s.DRAW_FRAMEBUFFER]=F),!0)},drawBuffers:function(b,F){let B=u,E=!1;if(b){B=c.get(F),B===void 0&&(B=[],c.set(F,B));let X=b.textures;if(B.length!==X.length||B[0]!==s.COLOR_ATTACHMENT0){for(let Z=0,$=X.length;Z<$;Z++)B[Z]=s.COLOR_ATTACHMENT0+Z;B.length=X.length,E=!0}}else B[0]!==s.BACK&&(B[0]=s.BACK,E=!0);E&&s.drawBuffers(B)},useProgram:function(b){return d!==b&&(s.useProgram(b),d=b,!0)},setBlending:P,setMaterial:function(b,F){b.side===ki?pt(s.CULL_FACE):at(s.CULL_FACE);let B=b.side===Be;F&&(B=!B),T(B),b.blending===Ks&&b.transparent===!1?P(Gi):P(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),i.setFunc(b.depthFunc),i.setTest(b.depthTest),i.setMask(b.depthWrite),e.setMask(b.colorWrite);let E=b.stencilWrite;n.setTest(E),E&&(n.setMask(b.stencilWriteMask),n.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),n.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),z(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):pt(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:T,setCullFace:L,setLineWidth:function(b){b!==I&&(k&&s.lineWidth(b),I=b)},setPolygonOffset:z,setScissorTest:function(b){b?at(s.SCISSOR_TEST):pt(s.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=s.TEXTURE0+V-1),N!==b&&(s.activeTexture(b),N=b)},bindTexture:function(b,F,B){B===void 0&&(B=N===null?s.TEXTURE0+V-1:N);let E=H[B];E===void 0&&(E={type:void 0,texture:void 0},H[B]=E),E.type===b&&E.texture===F||(N!==B&&(s.activeTexture(B),N=B),s.bindTexture(b,F||ot[b]),E.type=b,E.texture=F)},unbindTexture:function(){let b=H[N];b!==void 0&&b.type!==void 0&&(s.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D(...arguments)}catch(b){Tt("WebGLState:",b)}},compressedTexImage3D:function(){try{s.compressedTexImage3D(...arguments)}catch(b){Tt("WebGLState:",b)}},texImage2D:function(){try{s.texImage2D(...arguments)}catch(b){Tt("WebGLState:",b)}},texImage3D:function(){try{s.texImage3D(...arguments)}catch(b){Tt("WebGLState:",b)}},pixelStorei:function(b,F){h[b]!==F&&(s.pixelStorei(b,F),h[b]=F)},getParameter:function(b){return h[b]!==void 0?h[b]:s.getParameter(b)},updateUBOMapping:function(b,F){let B=a.get(F);B===void 0&&(B=new WeakMap,a.set(F,B));let E=B.get(b);E===void 0&&(E=s.getUniformBlockIndex(F,b.name),B.set(b,E))},uniformBlockBinding:function(b,F){let B=a.get(F).get(b);r.get(F)!==B&&(s.uniformBlockBinding(F,B,b.__bindingPointIndex),r.set(F,B))},texStorage2D:function(){try{s.texStorage2D(...arguments)}catch(b){Tt("WebGLState:",b)}},texStorage3D:function(){try{s.texStorage3D(...arguments)}catch(b){Tt("WebGLState:",b)}},texSubImage2D:function(){try{s.texSubImage2D(...arguments)}catch(b){Tt("WebGLState:",b)}},texSubImage3D:function(){try{s.texSubImage3D(...arguments)}catch(b){Tt("WebGLState:",b)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D(...arguments)}catch(b){Tt("WebGLState:",b)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D(...arguments)}catch(b){Tt("WebGLState:",b)}},scissor:function(b){ht.equals(b)===!1&&(s.scissor(b.x,b.y,b.z,b.w),ht.copy(b))},viewport:function(b){ct.equals(b)===!1&&(s.viewport(b.x,b.y,b.z,b.w),ct.copy(b))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),i.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),o={},h={},N=null,H={},l={},c=new WeakMap,u=[],d=null,p=!1,f=null,m=null,v=null,g=null,_=null,x=null,y=null,S=new gt(0,0,0),M=0,w=!1,D=null,C=null,I=null,U=null,O=null,ht.set(0,0,s.canvas.width,s.canvas.height),ct.set(0,0,s.canvas.width,s.canvas.height),e.reset(),i.reset(),n.reset()}}}function k1(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new rt,c=new WeakMap,u=new Set,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return f?new OffscreenCanvas(P,T):Ms("canvas")}function v(P,T,L){let z=1,b=tt(P);if((b.width>L||b.height>L)&&(z=L/Math.max(b.width,b.height)),z<1){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let F=Math.floor(z*b.width),B=Math.floor(z*b.height);d===void 0&&(d=m(F,B));let E=T?m(F,B):d;return E.width=F,E.height=B,E.getContext("2d").drawImage(P,0,0,F,B),ut("WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+F+"x"+B+")."),E}return"data"in P&&ut("WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),P}return P}function g(P){return P.generateMipmaps}function _(P){s.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,T,L,z,b,F=!1){if(P!==null){if(s[P]!==void 0)return s[P];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let B;z&&(B=t.get("EXT_texture_norm16"),B||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let E=T;if(T===s.RED&&(L===s.FLOAT&&(E=s.R32F),L===s.HALF_FLOAT&&(E=s.R16F),L===s.UNSIGNED_BYTE&&(E=s.R8),L===s.UNSIGNED_SHORT&&B&&(E=B.R16_EXT),L===s.SHORT&&B&&(E=B.R16_SNORM_EXT)),T===s.RED_INTEGER&&(L===s.UNSIGNED_BYTE&&(E=s.R8UI),L===s.UNSIGNED_SHORT&&(E=s.R16UI),L===s.UNSIGNED_INT&&(E=s.R32UI),L===s.BYTE&&(E=s.R8I),L===s.SHORT&&(E=s.R16I),L===s.INT&&(E=s.R32I)),T===s.RG&&(L===s.FLOAT&&(E=s.RG32F),L===s.HALF_FLOAT&&(E=s.RG16F),L===s.UNSIGNED_BYTE&&(E=s.RG8),L===s.UNSIGNED_SHORT&&B&&(E=B.RG16_EXT),L===s.SHORT&&B&&(E=B.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(L===s.UNSIGNED_BYTE&&(E=s.RG8UI),L===s.UNSIGNED_SHORT&&(E=s.RG16UI),L===s.UNSIGNED_INT&&(E=s.RG32UI),L===s.BYTE&&(E=s.RG8I),L===s.SHORT&&(E=s.RG16I),L===s.INT&&(E=s.RG32I)),T===s.RGB_INTEGER&&(L===s.UNSIGNED_BYTE&&(E=s.RGB8UI),L===s.UNSIGNED_SHORT&&(E=s.RGB16UI),L===s.UNSIGNED_INT&&(E=s.RGB32UI),L===s.BYTE&&(E=s.RGB8I),L===s.SHORT&&(E=s.RGB16I),L===s.INT&&(E=s.RGB32I)),T===s.RGBA_INTEGER&&(L===s.UNSIGNED_BYTE&&(E=s.RGBA8UI),L===s.UNSIGNED_SHORT&&(E=s.RGBA16UI),L===s.UNSIGNED_INT&&(E=s.RGBA32UI),L===s.BYTE&&(E=s.RGBA8I),L===s.SHORT&&(E=s.RGBA16I),L===s.INT&&(E=s.RGBA32I)),T===s.RGB&&(L===s.UNSIGNED_SHORT&&B&&(E=B.RGB16_EXT),L===s.SHORT&&B&&(E=B.RGB16_SNORM_EXT),L===s.UNSIGNED_INT_5_9_9_9_REV&&(E=s.RGB9_E5),L===s.UNSIGNED_INT_10F_11F_11F_REV&&(E=s.R11F_G11F_B10F)),T===s.RGBA){let X=F?xs:Wt.getTransfer(b);L===s.FLOAT&&(E=s.RGBA32F),L===s.HALF_FLOAT&&(E=s.RGBA16F),L===s.UNSIGNED_BYTE&&(E=X===Qt?s.SRGB8_ALPHA8:s.RGBA8),L===s.UNSIGNED_SHORT&&B&&(E=B.RGBA16_EXT),L===s.SHORT&&B&&(E=B.RGBA16_SNORM_EXT),L===s.UNSIGNED_SHORT_4_4_4_4&&(E=s.RGBA4),L===s.UNSIGNED_SHORT_5_5_5_1&&(E=s.RGB5_A1)}return E!==s.R16F&&E!==s.R32F&&E!==s.RG16F&&E!==s.RG32F&&E!==s.RGBA16F&&E!==s.RGBA32F||t.get("EXT_color_buffer_float"),E}function S(P,T){let L;return P?T===null||T===Vi||T===kr?L=s.DEPTH24_STENCIL8:T===Xe?L=s.DEPTH32F_STENCIL8:T===zr&&(L=s.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vi||T===kr?L=s.DEPTH_COMPONENT24:T===Xe?L=s.DEPTH_COMPONENT32F:T===zr&&(L=s.DEPTH_COMPONENT16),L}function M(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==We&&P.minFilter!==ae?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function w(P){let T=P.target;T.removeEventListener("dispose",w),(function(L){let z=i.get(L);if(z.__webglInit===void 0)return;let b=L.source,F=p.get(b);if(F){let B=F[z.__cacheKey];B.usedTimes--,B.usedTimes===0&&C(L),Object.keys(F).length===0&&p.delete(b)}i.remove(L)})(T),T.isVideoTexture&&c.delete(T),T.isHTMLTexture&&u.delete(T)}function D(P){let T=P.target;T.removeEventListener("dispose",D),(function(L){let z=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(z.__webglFramebuffer[F]))for(let B=0;B<z.__webglFramebuffer[F].length;B++)s.deleteFramebuffer(z.__webglFramebuffer[F][B]);else s.deleteFramebuffer(z.__webglFramebuffer[F]);z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer[F])}else{if(Array.isArray(z.__webglFramebuffer))for(let F=0;F<z.__webglFramebuffer.length;F++)s.deleteFramebuffer(z.__webglFramebuffer[F]);else s.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&s.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let F=0;F<z.__webglColorRenderbuffer.length;F++)z.__webglColorRenderbuffer[F]&&s.deleteRenderbuffer(z.__webglColorRenderbuffer[F]);z.__webglDepthRenderbuffer&&s.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let b=L.textures;for(let F=0,B=b.length;F<B;F++){let E=i.get(b[F]);E.__webglTexture&&(s.deleteTexture(E.__webglTexture),a.memory.textures--),i.remove(b[F])}i.remove(L)})(T)}function C(P){let T=i.get(P);s.deleteTexture(T.__webglTexture);let L=P.source;delete p.get(L)[T.__cacheKey],a.memory.textures--}let I=0;function U(P,T){let L=i.get(P);if(P.isVideoTexture&&(function(z){let b=a.render.frame;c.get(z)!==b&&(c.set(z,b),z.update())})(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&L.__version!==P.version){let z=P.image;if(z===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void H(L,P,T);ut("WebGLRenderer: Texture marked for update but image is incomplete")}}else P.isExternalTexture&&(L.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,L.__webglTexture,s.TEXTURE0+T)}let O={[fs]:s.REPEAT,[di]:s.CLAMP_TO_EDGE,[Fn]:s.MIRRORED_REPEAT},V={[We]:s.NEAREST,[hp]:s.NEAREST_MIPMAP_NEAREST,[ea]:s.NEAREST_MIPMAP_LINEAR,[ae]:s.LINEAR,[Go]:s.LINEAR_MIPMAP_NEAREST,[Si]:s.LINEAR_MIPMAP_LINEAR},k={[mp]:s.NEVER,[xp]:s.ALWAYS,[fp]:s.LESS,[$o]:s.LEQUAL,[gp]:s.EQUAL,[Qo]:s.GEQUAL,[_p]:s.GREATER,[vp]:s.NOTEQUAL};function G(P,T){if(T.type!==Xe||t.has("OES_texture_float_linear")!==!1||T.magFilter!==ae&&T.magFilter!==Go&&T.magFilter!==ea&&T.magFilter!==Si&&T.minFilter!==ae&&T.minFilter!==Go&&T.minFilter!==ea&&T.minFilter!==Si||ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,O[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,O[T.wrapT]),P!==s.TEXTURE_3D&&P!==s.TEXTURE_2D_ARRAY||s.texParameteri(P,s.TEXTURE_WRAP_R,O[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,V[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,V[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,k[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===We||T.minFilter!==ea&&T.minFilter!==Si||T.type===Xe&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function q(P,T){let L=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",w));let z=T.source,b=p.get(z);b===void 0&&(b={},p.set(z,b));let F=(function(B){let E=[];return E.push(B.wrapS),E.push(B.wrapT),E.push(B.wrapR||0),E.push(B.magFilter),E.push(B.minFilter),E.push(B.anisotropy),E.push(B.internalFormat),E.push(B.format),E.push(B.type),E.push(B.generateMipmaps),E.push(B.premultiplyAlpha),E.push(B.flipY),E.push(B.unpackAlignment),E.push(B.colorSpace),E.join()})(T);if(F!==P.__cacheKey){b[F]===void 0&&(b[F]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,L=!0),b[F].usedTimes++;let B=b[P.__cacheKey];B!==void 0&&(b[P.__cacheKey].usedTimes--,B.usedTimes===0&&C(T)),P.__cacheKey=F,P.__webglTexture=b[F].texture}return L}function N(P,T,L){return Math.floor(Math.floor(P/L)/T)}function H(P,T,L){let z=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(z=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(z=s.TEXTURE_3D);let b=q(P,T),F=T.source;e.bindTexture(z,P.__webglTexture,s.TEXTURE0+L);let B=i.get(F);if(F.version!==B.__version||b===!0){if(e.activeTexture(s.TEXTURE0+L),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let mt=Wt.getPrimaries(Wt.workingColorSpace),Ct=T.colorSpace===Kn?null:Wt.getPrimaries(T.colorSpace),Xt=T.colorSpace===Kn||mt===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let E=v(T.image,!1,n.maxTextureSize);E=St(T,E);let X=r.convert(T.format,T.colorSpace),Z=r.convert(T.type),$,lt=y(T.internalFormat,X,Z,T.normalized,T.colorSpace,T.isVideoTexture);G(z,T);let yt=T.mipmaps,et=T.isVideoTexture!==!0,bt=B.__version===void 0||b===!0,_t=F.dataReady,Mt=M(T,E);if(T.isDepthTexture)lt=S(T.format===Zn,T.type),bt&&(et?e.texStorage2D(s.TEXTURE_2D,1,lt,E.width,E.height):e.texImage2D(s.TEXTURE_2D,0,lt,E.width,E.height,0,X,Z,null));else if(T.isDataTexture)if(yt.length>0){et&&bt&&e.texStorage2D(s.TEXTURE_2D,Mt,lt,yt[0].width,yt[0].height);for(let mt=0,Ct=yt.length;mt<Ct;mt++)$=yt[mt],et?_t&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,$.width,$.height,X,Z,$.data):e.texImage2D(s.TEXTURE_2D,mt,lt,$.width,$.height,0,X,Z,$.data);T.generateMipmaps=!1}else et?(bt&&e.texStorage2D(s.TEXTURE_2D,Mt,lt,E.width,E.height),_t&&(function(mt,Ct,Xt,oe){let Kt=mt.updateRanges;if(Kt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct.width,Ct.height,Xt,oe,Ct.data);else{Kt.sort((Ut,se)=>Ut.start-se.start);let le=0;for(let Ut=1;Ut<Kt.length;Ut++){let se=Kt[le],ze=Kt[Ut],ji=se.start+se.count,fi=N(ze.start,Ct.width,4),we=N(se.start,Ct.width,4);ze.start<=ji+1&&fi===we&&N(ze.start+ze.count-1,Ct.width,4)===fi?se.count=Math.max(se.count,ze.start+ze.count-se.start):(++le,Kt[le]=ze)}Kt.length=le+1;let Ze=e.getParameter(s.UNPACK_ROW_LENGTH),Rt=e.getParameter(s.UNPACK_SKIP_PIXELS),Ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,Ct.width);for(let Ut=0,se=Kt.length;Ut<se;Ut++){let ze=Kt[Ut],ji=Math.floor(ze.start/4),fi=Math.ceil(ze.count/4),we=ji%Ct.width,ei=Math.floor(ji/Ct.width),Hr=fi;e.pixelStorei(s.UNPACK_SKIP_PIXELS,we),e.pixelStorei(s.UNPACK_SKIP_ROWS,ei),e.texSubImage2D(s.TEXTURE_2D,0,we,ei,Hr,1,Xt,oe,Ct.data)}mt.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Ze),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ht)}})(T,E,X,Z)):e.texImage2D(s.TEXTURE_2D,0,lt,E.width,E.height,0,X,Z,E.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){et&&bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,lt,yt[0].width,yt[0].height,E.depth);for(let mt=0,Ct=yt.length;mt<Ct;mt++)if($=yt[mt],T.format!==Qe)if(X!==null)if(et){if(_t)if(T.layerUpdates.size>0){let Xt=vu($.width,$.height,T.format,T.type);for(let oe of T.layerUpdates){let Kt=$.data.subarray(oe*Xt/$.data.BYTES_PER_ELEMENT,(oe+1)*Xt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,oe,$.width,$.height,1,X,Kt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,$.width,$.height,E.depth,X,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,mt,lt,$.width,$.height,E.depth,0,$.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?_t&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,$.width,$.height,E.depth,X,Z,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,mt,lt,$.width,$.height,E.depth,0,X,Z,$.data)}else{et&&bt&&e.texStorage2D(s.TEXTURE_2D,Mt,lt,yt[0].width,yt[0].height);for(let mt=0,Ct=yt.length;mt<Ct;mt++)$=yt[mt],T.format!==Qe?X!==null?et?_t&&e.compressedTexSubImage2D(s.TEXTURE_2D,mt,0,0,$.width,$.height,X,$.data):e.compressedTexImage2D(s.TEXTURE_2D,mt,lt,$.width,$.height,0,$.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?_t&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,$.width,$.height,X,Z,$.data):e.texImage2D(s.TEXTURE_2D,mt,lt,$.width,$.height,0,X,Z,$.data)}else if(T.isDataArrayTexture)if(et){if(bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,lt,E.width,E.height,E.depth),_t)if(T.layerUpdates.size>0){let mt=vu(E.width,E.height,T.format,T.type);for(let Ct of T.layerUpdates){let Xt=E.data.subarray(Ct*mt/E.data.BYTES_PER_ELEMENT,(Ct+1)*mt/E.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ct,E.width,E.height,1,X,Z,Xt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,E.width,E.height,E.depth,X,Z,E.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,lt,E.width,E.height,E.depth,0,X,Z,E.data);else if(T.isData3DTexture)et?(bt&&e.texStorage3D(s.TEXTURE_3D,Mt,lt,E.width,E.height,E.depth),_t&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,E.width,E.height,E.depth,X,Z,E.data)):e.texImage3D(s.TEXTURE_3D,0,lt,E.width,E.height,E.depth,0,X,Z,E.data);else if(T.isFramebufferTexture){if(bt)if(et)e.texStorage2D(s.TEXTURE_2D,Mt,lt,E.width,E.height);else{let mt=E.width,Ct=E.height;for(let Xt=0;Xt<Mt;Xt++)e.texImage2D(s.TEXTURE_2D,Xt,lt,mt,Ct,0,X,Z,null),mt>>=1,Ct>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let mt=s.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),E.parentNode!==mt)return mt.appendChild(E),u.add(T),mt.onpaint=le=>{let Ze=le.changedElements;for(let Rt of u)Ze.includes(Rt.image)&&(Rt.needsUpdate=!0)},void mt.requestPaint();let Ct=0,Xt=s.RGBA,oe=s.RGBA,Kt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,Ct,Xt,oe,Kt,E),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(yt.length>0){if(et&&bt){let mt=tt(yt[0]);e.texStorage2D(s.TEXTURE_2D,Mt,lt,mt.width,mt.height)}for(let mt=0,Ct=yt.length;mt<Ct;mt++)$=yt[mt],et?_t&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,X,Z,$):e.texImage2D(s.TEXTURE_2D,mt,lt,X,Z,$);T.generateMipmaps=!1}else if(et){if(bt){let mt=tt(E);e.texStorage2D(s.TEXTURE_2D,Mt,lt,mt.width,mt.height)}_t&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,X,Z,E)}else e.texImage2D(s.TEXTURE_2D,0,lt,X,Z,E);g(T)&&_(z),B.__version=F.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Y(P,T,L,z,b,F){let B=r.convert(L.format,L.colorSpace),E=r.convert(L.type),X=y(L.internalFormat,B,E,L.normalized,L.colorSpace),Z=i.get(T),$=i.get(L);if($.__renderTarget=T,!Z.__hasExternalTextures){let lt=Math.max(1,T.width>>F),yt=Math.max(1,T.height>>F);b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY?e.texImage3D(b,F,X,lt,yt,T.depth,0,B,E,null):e.texImage2D(b,F,X,lt,yt,0,B,E,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),pt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,z,b,$.__webglTexture,0,at(T)):(b===s.TEXTURE_2D||b>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,z,b,$.__webglTexture,F),e.bindFramebuffer(s.FRAMEBUFFER,null)}function K(P,T,L){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let z=T.depthTexture,b=z&&z.isDepthTexture?z.type:null,F=S(T.stencilBuffer,b),B=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at(T),F,T.width,T.height):L?s.renderbufferStorageMultisample(s.RENDERBUFFER,at(T),F,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,F,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,B,s.RENDERBUFFER,P)}else{let z=T.textures;for(let b=0;b<z.length;b++){let F=z[b],B=r.convert(F.format,F.colorSpace),E=r.convert(F.type),X=y(F.internalFormat,B,E,F.normalized,F.colorSpace);pt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at(T),X,T.width,T.height):L?s.renderbufferStorageMultisample(s.RENDERBUFFER,at(T),X,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,X,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(P,T,L){let z=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let b=i.get(T.depthTexture);if(b.__renderTarget=T,b.__webglTexture&&T.depthTexture.image.width===T.width&&T.depthTexture.image.height===T.height||(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),z){if(b.__webglInit===void 0&&(b.__webglInit=!0,T.depthTexture.addEventListener("dispose",w)),b.__webglTexture===void 0){b.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture),G(s.TEXTURE_CUBE_MAP,T.depthTexture);let Z=r.convert(T.depthTexture.format),$=r.convert(T.depthTexture.type),lt;T.depthTexture.format===Tn?lt=s.DEPTH_COMPONENT24:T.depthTexture.format===Zn&&(lt=s.DEPTH24_STENCIL8);for(let yt=0;yt<6;yt++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,lt,T.width,T.height,0,Z,$,null)}}else U(T.depthTexture,0);let F=b.__webglTexture,B=at(T),E=z?s.TEXTURE_CUBE_MAP_POSITIVE_X+L:s.TEXTURE_2D,X=T.depthTexture.format===Zn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Tn)pt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,E,F,0,B):s.framebufferTexture2D(s.FRAMEBUFFER,X,E,F,0);else{if(T.depthTexture.format!==Zn)throw new Error("Unknown depthTexture format");pt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,E,F,0,B):s.framebufferTexture2D(s.FRAMEBUFFER,X,E,F,0)}}function ct(P){let T=i.get(P),L=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let z=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),z){let b=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,z.removeEventListener("dispose",b)};z.addEventListener("dispose",b),T.__depthDisposeCallback=b}T.__boundDepthTexture=z}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(L)for(let z=0;z<6;z++)ht(T.__webglFramebuffer[z],P,z);else{let z=P.texture.mipmaps;z&&z.length>0?ht(T.__webglFramebuffer[0],P,0):ht(T.__webglFramebuffer,P,0)}else if(L){T.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[z]),T.__webglDepthbuffer[z]===void 0)T.__webglDepthbuffer[z]=s.createRenderbuffer(),K(T.__webglDepthbuffer[z],P,!1);else{let b=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=T.__webglDepthbuffer[z];s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,b,s.RENDERBUFFER,F)}}else{let z=P.texture.mipmaps;if(z&&z.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),K(T.__webglDepthbuffer,P,!1);else{let b=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,b,s.RENDERBUFFER,F)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}let Q=[],ot=[];function at(P){return Math.min(n.maxSamples,P.samples)}function pt(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function St(P,T){let L=P.colorSpace,z=P.format,b=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||L!==vs&&L!==Kn&&(Wt.getTransfer(L)===Qt?z===Qe&&b===ai||ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Tt("WebGLTextures: Unsupported texture color space:",L)),T}function tt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=function(){let P=I;return P>=n.maxTextures&&ut("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),I+=1,P},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(P){I=P},this.setTexture2D=U,this.setTexture2DArray=function(P,T){let L=i.get(P);P.isRenderTargetTexture===!1&&P.version>0&&L.__version!==P.version?H(L,P,T):(P.isExternalTexture&&(L.__webglTexture=P.sourceTexture?P.sourceTexture:null),e.bindTexture(s.TEXTURE_2D_ARRAY,L.__webglTexture,s.TEXTURE0+T))},this.setTexture3D=function(P,T){let L=i.get(P);P.isRenderTargetTexture===!1&&P.version>0&&L.__version!==P.version?H(L,P,T):e.bindTexture(s.TEXTURE_3D,L.__webglTexture,s.TEXTURE0+T)},this.setTextureCube=function(P,T){let L=i.get(P);P.isCubeDepthTexture!==!0&&P.version>0&&L.__version!==P.version?(function(z,b,F){if(b.image.length!==6)return;let B=q(z,b),E=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+F);let X=i.get(E);if(E.version!==X.__version||B===!0){e.activeTexture(s.TEXTURE0+F);let Z=Wt.getPrimaries(Wt.workingColorSpace),$=b.colorSpace===Kn?null:Wt.getPrimaries(b.colorSpace),lt=b.colorSpace===Kn||Z===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let yt=b.isCompressedTexture||b.image[0].isCompressedTexture,et=b.image[0]&&b.image[0].isDataTexture,bt=[];for(let Rt=0;Rt<6;Rt++)bt[Rt]=yt||et?et?b.image[Rt].image:b.image[Rt]:v(b.image[Rt],!0,n.maxCubemapSize),bt[Rt]=St(b,bt[Rt]);let _t=bt[0],Mt=r.convert(b.format,b.colorSpace),mt=r.convert(b.type),Ct=y(b.internalFormat,Mt,mt,b.normalized,b.colorSpace),Xt=b.isVideoTexture!==!0,oe=X.__version===void 0||B===!0,Kt=E.dataReady,le,Ze=M(b,_t);if(G(s.TEXTURE_CUBE_MAP,b),yt){Xt&&oe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ze,Ct,_t.width,_t.height);for(let Rt=0;Rt<6;Rt++){le=bt[Rt].mipmaps;for(let Ht=0;Ht<le.length;Ht++){let Ut=le[Ht];b.format!==Qe?Mt!==null?Xt?Kt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht,0,0,Ut.width,Ut.height,Mt,Ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht,Ct,Ut.width,Ut.height,0,Ut.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?Kt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht,0,0,Ut.width,Ut.height,Mt,mt,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht,Ct,Ut.width,Ut.height,0,Mt,mt,Ut.data)}}}else{if(le=b.mipmaps,Xt&&oe){le.length>0&&Ze++;let Rt=tt(bt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ze,Ct,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(et){Xt?Kt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,bt[Rt].width,bt[Rt].height,Mt,mt,bt[Rt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Ct,bt[Rt].width,bt[Rt].height,0,Mt,mt,bt[Rt].data);for(let Ht=0;Ht<le.length;Ht++){let Ut=le[Ht].image[Rt].image;Xt?Kt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht+1,0,0,Ut.width,Ut.height,Mt,mt,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht+1,Ct,Ut.width,Ut.height,0,Mt,mt,Ut.data)}}else{Xt?Kt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,Mt,mt,bt[Rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Ct,Mt,mt,bt[Rt]);for(let Ht=0;Ht<le.length;Ht++){let Ut=le[Ht];Xt?Kt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht+1,0,0,Mt,mt,Ut.image[Rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht+1,Ct,Mt,mt,Ut.image[Rt])}}}g(b)&&_(s.TEXTURE_CUBE_MAP),X.__version=E.version,b.onUpdate&&b.onUpdate(b)}z.__version=b.version})(L,P,T):e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+T)},this.rebindTextures=function(P,T,L){let z=i.get(P);T!==void 0&&Y(z.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),L!==void 0&&ct(P)},this.setupRenderTarget=function(P){let T=P.texture,L=i.get(P),z=i.get(T);P.addEventListener("dispose",D);let b=P.textures,F=P.isWebGLCubeRenderTarget===!0,B=b.length>1;if(B||(z.__webglTexture===void 0&&(z.__webglTexture=s.createTexture()),z.__version=T.version,a.memory.textures++),F){L.__webglFramebuffer=[];for(let E=0;E<6;E++)if(T.mipmaps&&T.mipmaps.length>0){L.__webglFramebuffer[E]=[];for(let X=0;X<T.mipmaps.length;X++)L.__webglFramebuffer[E][X]=s.createFramebuffer()}else L.__webglFramebuffer[E]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){L.__webglFramebuffer=[];for(let E=0;E<T.mipmaps.length;E++)L.__webglFramebuffer[E]=s.createFramebuffer()}else L.__webglFramebuffer=s.createFramebuffer();if(B)for(let E=0,X=b.length;E<X;E++){let Z=i.get(b[E]);Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&pt(P)===!1){L.__webglMultisampledFramebuffer=s.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let E=0;E<b.length;E++){let X=b[E];L.__webglColorRenderbuffer[E]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,L.__webglColorRenderbuffer[E]);let Z=r.convert(X.format,X.colorSpace),$=r.convert(X.type),lt=y(X.internalFormat,Z,$,X.normalized,X.colorSpace,P.isXRRenderTarget===!0),yt=at(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,lt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+E,s.RENDERBUFFER,L.__webglColorRenderbuffer[E])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(L.__webglDepthRenderbuffer=s.createRenderbuffer(),K(L.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(F){e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture),G(s.TEXTURE_CUBE_MAP,T);for(let E=0;E<6;E++)if(T.mipmaps&&T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)Y(L.__webglFramebuffer[E][X],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+E,X);else Y(L.__webglFramebuffer[E],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+E,0);g(T)&&_(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(B){for(let E=0,X=b.length;E<X;E++){let Z=b[E],$=i.get(Z),lt=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),G(lt,Z),Y(L.__webglFramebuffer,P,Z,s.COLOR_ATTACHMENT0+E,lt,0),g(Z)&&_(lt)}e.unbindTexture()}else{let E=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(E=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(E,z.__webglTexture),G(E,T),T.mipmaps&&T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)Y(L.__webglFramebuffer[X],P,T,s.COLOR_ATTACHMENT0,E,X);else Y(L.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,E,0);g(T)&&_(E),e.unbindTexture()}P.depthBuffer&&ct(P)},this.updateRenderTargetMipmap=function(P){let T=P.textures;for(let L=0,z=T.length;L<z;L++){let b=T[L];if(g(b)){let F=x(P),B=i.get(b).__webglTexture;e.bindTexture(F,B),_(F),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(P){if(P.samples>0){if(pt(P)===!1){let T=P.textures,L=P.width,z=P.height,b=s.COLOR_BUFFER_BIT,F=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,B=i.get(P),E=T.length>1;if(E)for(let Z=0;Z<T.length;Z++)e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer);let X=P.texture.mipmaps;X&&X.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let Z=0;Z<T.length;Z++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(b|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(b|=s.STENCIL_BUFFER_BIT)),E){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let $=i.get(T[Z]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$,0)}s.blitFramebuffer(0,0,L,z,0,0,L,z,b,s.NEAREST),h===!0&&(Q.length=0,ot.length=0,Q.push(s.COLOR_ATTACHMENT0+Z),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Q.push(F),ot.push(F),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ot)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),E)for(let Z=0;Z<T.length;Z++){e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let $=i.get(T[Z]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.TEXTURE_2D,$,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&h){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=pt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function S0(s,t){return{convert:function(e,i=Kn){let n,r=Wt.getTransfer(i);if(e===ai)return s.UNSIGNED_BYTE;if(e===Ho)return s.UNSIGNED_SHORT_4_4_4_4;if(e===Wo)return s.UNSIGNED_SHORT_5_5_5_1;if(e===Nc)return s.UNSIGNED_INT_5_9_9_9_REV;if(e===Uc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(e===Lc)return s.BYTE;if(e===Dc)return s.SHORT;if(e===zr)return s.UNSIGNED_SHORT;if(e===Vo)return s.INT;if(e===Vi)return s.UNSIGNED_INT;if(e===Xe)return s.FLOAT;if(e===Hi)return s.HALF_FLOAT;if(e===cp)return s.ALPHA;if(e===up)return s.RGB;if(e===Qe)return s.RGBA;if(e===Tn)return s.DEPTH_COMPONENT;if(e===Zn)return s.DEPTH_STENCIL;if(e===Xo)return s.RED;if(e===ia)return s.RED_INTEGER;if(e===Jn)return s.RG;if(e===Oc)return s.RG_INTEGER;if(e===Fc)return s.RGBA_INTEGER;if(e===jo||e===qo||e===Yo||e===Zo)if(r===Qt){if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(e===jo)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===qo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Yo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===Zo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=t.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(e===jo)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===qo)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Yo)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===Zo)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Bc||e===zc||e===kc||e===Gc){if(n=t.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(e===Bc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===zc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===kc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Gc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===Vc||e===Hc||e===Wc||e===Xc||e===jc||e===Jo||e===qc){if(n=t.get("WEBGL_compressed_texture_etc"),n===null)return null;if(e===Vc||e===Hc)return r===Qt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(e===Wc)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(e===Xc)return n.COMPRESSED_R11_EAC;if(e===jc)return n.COMPRESSED_SIGNED_R11_EAC;if(e===Jo)return n.COMPRESSED_RG11_EAC;if(e===qc)return n.COMPRESSED_SIGNED_RG11_EAC}if(e===Yc||e===Zc||e===Jc||e===Kc||e===$c||e===Qc||e===tu||e===eu||e===iu||e===nu||e===ru||e===su||e===au||e===ou){if(n=t.get("WEBGL_compressed_texture_astc"),n===null)return null;if(e===Yc)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Zc)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Jc)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Kc)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===$c)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Qc)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===tu)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===eu)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===iu)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===nu)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===ru)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===su)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===au)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===ou)return r===Qt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===lu||e===hu||e===cu){if(n=t.get("EXT_texture_compression_bptc"),n===null)return null;if(e===lu)return r===Qt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===hu)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===cu)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===uu||e===du||e===Ko||e===pu){if(n=t.get("EXT_texture_compression_rgtc"),n===null)return null;if(e===uu)return n.COMPRESSED_RED_RGTC1_EXT;if(e===du)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===Ko)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===pu)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===kr?s.UNSIGNED_INT_24_8:s[e]!==void 0?s[e]:null}}}var Xp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Rs(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ti({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jp=class extends ri{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",h=1,l=null,c=null,u=null,d=null,p=null,f=null,m=typeof XRWebGLBinding<"u",v=new Xp,g={},_=e.getContextAttributes(),x=null,y=null,S=[],M=[],w=new rt,D=null,C=new Se;C.viewport=new ne;let I=new Se;I.viewport=new ne;let U=[C,I],O=new Io,V=null,k=null;function G(Q){let ot=M.indexOf(Q.inputSource);if(ot===-1)return;let at=S[ot];at!==void 0&&(at.update(Q.inputSource,Q.frame,l||a),at.dispatchEvent({type:Q.type,data:Q.inputSource}))}function q(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",q),n.removeEventListener("inputsourceschange",N);for(let Q=0;Q<S.length;Q++){let ot=M[Q];ot!==null&&(M[Q]=null,S[Q].disconnect(ot))}V=null,k=null,v.reset();for(let Q in g)delete g[Q];t.setRenderTarget(x),p=null,d=null,u=null,n=null,y=null,ct.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}function N(Q){for(let ot=0;ot<Q.removed.length;ot++){let at=Q.removed[ot],pt=M.indexOf(at);pt>=0&&(M[pt]=null,S[pt].disconnect(at))}for(let ot=0;ot<Q.added.length;ot++){let at=Q.added[ot],pt=M.indexOf(at);if(pt===-1){for(let tt=0;tt<S.length;tt++){if(tt>=M.length){M.push(at),pt=tt;break}if(M[tt]===null){M[tt]=at,pt=tt;break}}if(pt===-1)break}let St=S[pt];St&&St.connect(at)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=S[Q];return ot===void 0&&(ot=new yr,S[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=S[Q];return ot===void 0&&(ot=new yr,S[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=S[Q];return ot===void 0&&(ot=new yr,S[Q]=ot),ot.getHandSpace()},this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(Q){if(n=Q,n!==null){if(x=t.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",q),n.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(w),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,at=null,pt=null;_.depth&&(pt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=_.stencil?Zn:Tn,at=_.stencil?kr:Vi);let St={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(St),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new je(d.textureWidth,d.textureHeight,{format:Qe,type:ai,depthTexture:new nn(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ot={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,ot),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new je(p.framebufferWidth,p.framebufferHeight,{format:Qe,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await n.requestReferenceSpace(o),ct.setContext(n),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let H=new R,Y=new R;function K(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(n===null)return;let ot=Q.near,at=Q.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(at=v.depthFar)),O.near=I.near=C.near=ot,O.far=I.far=C.far=at,V===O.near&&k===O.far||(n.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,k=O.far),O.layers.mask=6|Q.layers.mask,C.layers.mask=-5&O.layers.mask,I.layers.mask=-3&O.layers.mask;let pt=Q.parent,St=O.cameras;K(O,pt);for(let tt=0;tt<St.length;tt++)K(St[tt],pt);St.length===2?(function(tt,P,T){H.setFromMatrixPosition(P.matrixWorld),Y.setFromMatrixPosition(T.matrixWorld);let L=H.distanceTo(Y),z=P.projectionMatrix.elements,b=T.projectionMatrix.elements,F=z[14]/(z[10]-1),B=z[14]/(z[10]+1),E=(z[9]+1)/z[5],X=(z[9]-1)/z[5],Z=(z[8]-1)/z[0],$=(b[8]+1)/b[0],lt=F*Z,yt=F*$,et=L/(-Z+$),bt=et*-Z;if(P.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(bt),tt.translateZ(et),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),z[10]===-1)tt.projectionMatrix.copy(P.projectionMatrix),tt.projectionMatrixInverse.copy(P.projectionMatrixInverse);else{let _t=F+et,Mt=B+et,mt=lt-bt,Ct=yt+(L-bt),Xt=E*B/Mt*_t,oe=X*B/Mt*_t;tt.projectionMatrix.makePerspective(mt,Ct,Xt,oe,_t,Mt),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}})(O,C,I):O.projectionMatrix.copy(C.projectionMatrix),(function(tt,P,T){T===null?tt.matrix.copy(P.matrixWorld):(tt.matrix.copy(T.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(P.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(P.projectionMatrix),tt.projectionMatrixInverse.copy(P.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=2*gr*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)})(Q,O,pt)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||p!==null)return h},this.setFoveation=function(Q){h=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(O)},this.getCameraTexture=function(Q){return g[Q]};let ht=null,ct=new g0;ct.setAnimationLoop(function(Q,ot){if(c=ot.getViewerPose(l||a),f=ot,c!==null){let at=c.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let pt=!1;at.length!==O.cameras.length&&(O.cameras.length=0,pt=!0);for(let tt=0;tt<at.length;tt++){let P=at[tt],T=null;if(p!==null)T=p.getViewport(P);else{let z=u.getViewSubImage(d,P);T=z.viewport,tt===0&&(t.setRenderTargetTextures(y,z.colorTexture,z.depthStencilTexture),t.setRenderTarget(y))}let L=U[tt];L===void 0&&(L=new Se,L.layers.enable(tt),L.viewport=new ne,U[tt]=L),L.matrix.fromArray(P.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(P.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(T.x,T.y,T.width,T.height),tt===0&&(O.matrix.copy(L.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),pt===!0&&O.cameras.push(L)}let St=n.enabledFeatures;if(St&&St.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&m){u=i.getBinding();let tt=u.getDepthInformation(at[0]);tt&&tt.isValid&&tt.texture&&v.init(tt,n.renderState)}if(St&&St.includes("camera-access")&&m){t.state.unbindTexture(),u=i.getBinding();for(let tt=0;tt<at.length;tt++){let P=at[tt].camera;if(P){let T=g[P];T||(T=new Rs,g[P]=T);let L=u.getCameraImage(P);T.sourceTexture=L}}}}for(let at=0;at<S.length;at++){let pt=M[at],St=S[at];pt!==null&&St!==void 0&&St.update(pt,ot,l||a)}ht&&ht(Q,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),f=null}),this.setAnimationLoop=function(Q){ht=Q},this.dispose=function(){}}},G1=new Lt,b0=new Bt;function V1(s,t){function e(n,r){n.matrixAutoUpdate===!0&&n.updateMatrix(),r.value.copy(n.matrix)}function i(n,r){n.opacity.value=r.opacity,r.color&&n.diffuse.value.copy(r.color),r.emissive&&n.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(n.map.value=r.map,e(r.map,n.mapTransform)),r.alphaMap&&(n.alphaMap.value=r.alphaMap,e(r.alphaMap,n.alphaMapTransform)),r.bumpMap&&(n.bumpMap.value=r.bumpMap,e(r.bumpMap,n.bumpMapTransform),n.bumpScale.value=r.bumpScale,r.side===Be&&(n.bumpScale.value*=-1)),r.normalMap&&(n.normalMap.value=r.normalMap,e(r.normalMap,n.normalMapTransform),n.normalScale.value.copy(r.normalScale),r.side===Be&&n.normalScale.value.negate()),r.displacementMap&&(n.displacementMap.value=r.displacementMap,e(r.displacementMap,n.displacementMapTransform),n.displacementScale.value=r.displacementScale,n.displacementBias.value=r.displacementBias),r.emissiveMap&&(n.emissiveMap.value=r.emissiveMap,e(r.emissiveMap,n.emissiveMapTransform)),r.specularMap&&(n.specularMap.value=r.specularMap,e(r.specularMap,n.specularMapTransform)),r.alphaTest>0&&(n.alphaTest.value=r.alphaTest);let a=t.get(r),o=a.envMap,h=a.envMapRotation;o&&(n.envMap.value=o,n.envMapRotation.value.setFromMatrix4(G1.makeRotationFromEuler(h)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&n.envMapRotation.value.premultiply(b0),n.reflectivity.value=r.reflectivity,n.ior.value=r.ior,n.refractionRatio.value=r.refractionRatio),r.lightMap&&(n.lightMap.value=r.lightMap,n.lightMapIntensity.value=r.lightMapIntensity,e(r.lightMap,n.lightMapTransform)),r.aoMap&&(n.aoMap.value=r.aoMap,n.aoMapIntensity.value=r.aoMapIntensity,e(r.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,r){r.color.getRGB(n.fogColor.value,Sp(s)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)},refreshMaterialUniforms:function(n,r,a,o,h){r.isNodeMaterial?r.uniformsNeedUpdate=!1:r.isMeshBasicMaterial?i(n,r):r.isMeshLambertMaterial?(i(n,r),r.envMap&&(n.envMapIntensity.value=r.envMapIntensity)):r.isMeshToonMaterial?(i(n,r),(function(l,c){c.gradientMap&&(l.gradientMap.value=c.gradientMap)})(n,r)):r.isMeshPhongMaterial?(i(n,r),(function(l,c){l.specular.value.copy(c.specular),l.shininess.value=Math.max(c.shininess,1e-4)})(n,r),r.envMap&&(n.envMapIntensity.value=r.envMapIntensity)):r.isMeshStandardMaterial?(i(n,r),(function(l,c){l.metalness.value=c.metalness,c.metalnessMap&&(l.metalnessMap.value=c.metalnessMap,e(c.metalnessMap,l.metalnessMapTransform)),l.roughness.value=c.roughness,c.roughnessMap&&(l.roughnessMap.value=c.roughnessMap,e(c.roughnessMap,l.roughnessMapTransform)),c.envMap&&(l.envMapIntensity.value=c.envMapIntensity)})(n,r),r.isMeshPhysicalMaterial&&(function(l,c,u){l.ior.value=c.ior,c.sheen>0&&(l.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),l.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(l.sheenColorMap.value=c.sheenColorMap,e(c.sheenColorMap,l.sheenColorMapTransform)),c.sheenRoughnessMap&&(l.sheenRoughnessMap.value=c.sheenRoughnessMap,e(c.sheenRoughnessMap,l.sheenRoughnessMapTransform))),c.clearcoat>0&&(l.clearcoat.value=c.clearcoat,l.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(l.clearcoatMap.value=c.clearcoatMap,e(c.clearcoatMap,l.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,e(c.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(l.clearcoatNormalMap.value=c.clearcoatNormalMap,e(c.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Be&&l.clearcoatNormalScale.value.negate())),c.dispersion>0&&(l.dispersion.value=c.dispersion),c.iridescence>0&&(l.iridescence.value=c.iridescence,l.iridescenceIOR.value=c.iridescenceIOR,l.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(l.iridescenceMap.value=c.iridescenceMap,e(c.iridescenceMap,l.iridescenceMapTransform)),c.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=c.iridescenceThicknessMap,e(c.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),c.transmission>0&&(l.transmission.value=c.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),c.transmissionMap&&(l.transmissionMap.value=c.transmissionMap,e(c.transmissionMap,l.transmissionMapTransform)),l.thickness.value=c.thickness,c.thicknessMap&&(l.thicknessMap.value=c.thicknessMap,e(c.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=c.attenuationDistance,l.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(l.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(l.anisotropyMap.value=c.anisotropyMap,e(c.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=c.specularIntensity,l.specularColor.value.copy(c.specularColor),c.specularColorMap&&(l.specularColorMap.value=c.specularColorMap,e(c.specularColorMap,l.specularColorMapTransform)),c.specularIntensityMap&&(l.specularIntensityMap.value=c.specularIntensityMap,e(c.specularIntensityMap,l.specularIntensityMapTransform))})(n,r,h)):r.isMeshMatcapMaterial?(i(n,r),(function(l,c){c.matcap&&(l.matcap.value=c.matcap)})(n,r)):r.isMeshDepthMaterial?i(n,r):r.isMeshDistanceMaterial?(i(n,r),(function(l,c){let u=t.get(c).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(n,r)):r.isMeshNormalMaterial?i(n,r):r.isLineBasicMaterial?((function(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,c.map&&(l.map.value=c.map,e(c.map,l.mapTransform))})(n,r),r.isLineDashedMaterial&&(function(l,c){l.dashSize.value=c.dashSize,l.totalSize.value=c.dashSize+c.gapSize,l.scale.value=c.scale})(n,r)):r.isPointsMaterial?(function(l,c,u,d){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.size.value=c.size*u,l.scale.value=.5*d,c.map&&(l.map.value=c.map,e(c.map,l.uvTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,e(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)})(n,r,a,o):r.isSpriteMaterial?(function(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.rotation.value=c.rotation,c.map&&(l.map.value=c.map,e(c.map,l.mapTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,e(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)})(n,r):r.isShadowMaterial?(n.color.value.copy(r.color),n.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function H1(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(u,d,p,f){let m=u.value,v=d+"_"+p;if(f[v]===void 0)return typeof m=="number"||typeof m=="boolean"?f[v]=m:ArrayBuffer.isView(m)?f[v]=m.slice():f[v]=m.clone(),!0;{let g=f[v];if(typeof m=="number"||typeof m=="boolean"){if(g!==m)return f[v]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(g.equals(m)===!1)return g.copy(m),!0}}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(d.boundary=16,d.storage=u.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",u),d}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),s.deleteBuffer(n[d.id]),delete n[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(v){let g=v.uniforms,_=0,x=16;for(let S=0,M=g.length;S<M;S++){let w=Array.isArray(g[S])?g[S]:[g[S]];for(let D=0,C=w.length;D<C;D++){let I=w[D],U=Array.isArray(I.value)?I.value:[I.value];for(let O=0,V=U.length;O<V;O++){let k=l(U[O]),G=_%x,q=G%k.boundary,N=G+q;_+=q,N!==0&&x-N<k.storage&&(_+=x-N),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=k.storage}}}let y=_%x;y>0&&(_+=x-y),v.__size=_,v.__cache={}})(u),p=(function(v){let g=(function(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Tt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=g;let _=s.createBuffer(),x=v.__size,y=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,x,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,g,_),_})(u),n[u.id]=p,u.addEventListener("dispose",c));let f=d.program;i.updateUBOMapping(u,f);let m=t.render.frame;r[u.id]!==m&&((function(v){let g=n[v.id],_=v.uniforms,x=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,g);for(let y=0,S=_.length;y<S;y++){let M=Array.isArray(_[y])?_[y]:[_[y]];for(let w=0,D=M.length;w<D;w++){let C=M[w];if(h(C,y,w,x)===!0){let I=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],O=0;for(let V=0;V<U.length;V++){let k=U[V],G=l(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,I+O,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):ArrayBuffer.isView(k)?C.__data.set(new k.constructor(k.buffer,k.byteOffset,C.__data.length)):(k.toArray(C.__data,O),O+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(u),r[u.id]=m)},dispose:function(){for(let u in n)s.deleteBuffer(n[u]);a=[],n={},r={}}}}b0.set(-1,0,0,0,1,0,0,0,1);var W1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sn=null,qp=class{constructor(t={}){let{canvas:e=yp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ai}=t,f;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=p,v=new Set([Fc,Oc,ia]),g=new Set([ai,Vi,zr,kr,Ho,Wo]),_=new Uint32Array(4),x=new Int32Array(4),y=new R,S=null,M=null,w=[],D=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,O=null;this._outputColorSpace=Oe;let V=0,k=0,G=null,q=-1,N=null,H=new ne,Y=new ne,K=null,ht=new gt(0),ct=0,Q=e.width,ot=e.height,at=1,pt=null,St=null,tt=new ne(0,0,Q,ot),P=new ne(0,0,Q,ot),T=!1,L=new _n,z=!1,b=!1,F=new Lt,B=new R,E=new ne,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function $(){return G===null?at:1}let lt,yt,et,bt,_t,Mt,mt,Ct,Xt,oe,Kt,le,Ze,Rt,Ht,Ut,se,ze,ji,fi,we,ei,Hr,W=i;function um(A,j){return e.getContext(A,j)}try{let A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"184"}`),e.addEventListener("webglcontextlost",pm,!1),e.addEventListener("webglcontextrestored",mm,!1),e.addEventListener("webglcontextcreationerror",fm,!1),W===null){let j="webgl2";if(W=um(j,A),W===null)throw um(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw Tt("WebGLRenderer: "+A.message),A}function dm(){lt=new vv(W),lt.init(),we=new S0(W,lt),yt=new mv(W,lt,t,we),et=new z1(W,lt),yt.reversedDepthBuffer&&d&&et.buffers.depth.setReversed(!0),bt=new Mv(W),_t=new C1,Mt=new k1(W,lt,et,_t,yt,we,bt),mt=new _v(I),Ct=new hv(W),ei=new dv(W,Ct),Xt=new xv(W,Ct,bt,ei),oe=new bv(W,Xt,Ct,ei,bt),ze=new Sv(W,yt,Mt),Ht=new fv(_t),Kt=new A1(I,mt,lt,yt,ei,Ht),le=new V1(I,_t),Ze=new P1,Rt=new U1(lt),se=new uv(I,mt,et,oe,f,h),Ut=new B1(I,oe,yt),Hr=new H1(W,bt,yt,et),ji=new pv(W,lt,bt),fi=new yv(W,lt,bt),bt.programs=Kt.programs,I.capabilities=yt,I.extensions=lt,I.properties=_t,I.renderLists=Ze,I.shadowMap=Ut,I.state=et,I.info=bt}dm(),m!==ai&&(C=new wv(m,e.width,e.height,n,r));let ve=new jp(I,W);function pm(A){A.preventDefault(),Ss("WebGLRenderer: Context Lost."),U=!0}function mm(){Ss("WebGLRenderer: Context Restored."),U=!1;let A=bt.autoReset,j=Ut.enabled,J=Ut.autoUpdate,st=Ut.needsUpdate,it=Ut.type;dm(),bt.autoReset=A,Ut.enabled=j,Ut.autoUpdate=J,Ut.needsUpdate=st,Ut.type=it}function fm(A){Tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function gm(A){let j=A.target;j.removeEventListener("dispose",gm),(function(J){(function(st){let it=_t.get(st).programs;it!==void 0&&(it.forEach(function(dt){Kt.releaseProgram(dt)}),st.isShaderMaterial&&Kt.releaseShaderCache(st))})(J),_t.remove(J)})(j)}function _m(A,j,J){A.transparent===!0&&A.side===ki&&A.forceSinglePass===!1?(A.side=Be,A.needsUpdate=!0,fl(A,j,J),A.side=Fr,A.needsUpdate=!0,fl(A,j,J),A.side=ki):fl(A,j,J)}this.xr=ve,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let A=lt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=lt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(A){A!==void 0&&(at=A,this.setSize(Q,ot,!1))},this.getSize=function(A){return A.set(Q,ot)},this.setSize=function(A,j,J=!0){ve.isPresenting?ut("WebGLRenderer: Can't change size while VR device is presenting."):(Q=A,ot=j,e.width=Math.floor(A*at),e.height=Math.floor(j*at),J===!0&&(e.style.width=A+"px",e.style.height=j+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,j))},this.getDrawingBufferSize=function(A){return A.set(Q*at,ot*at).floor()},this.setDrawingBufferSize=function(A,j,J){Q=A,ot=j,at=J,e.width=Math.floor(A*J),e.height=Math.floor(j*J),this.setViewport(0,0,A,j)},this.setEffects=function(A){if(m!==ai){if(A){for(let j=0;j<A.length;j++)if(A[j].isOutputPass===!0){ut("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])}else Tt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(tt)},this.setViewport=function(A,j,J,st){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,j,J,st),et.viewport(H.copy(tt).multiplyScalar(at).round())},this.getScissor=function(A){return A.copy(P)},this.setScissor=function(A,j,J,st){A.isVector4?P.set(A.x,A.y,A.z,A.w):P.set(A,j,J,st),et.scissor(Y.copy(P).multiplyScalar(at).round())},this.getScissorTest=function(){return T},this.setScissorTest=function(A){et.setScissorTest(T=A)},this.setOpaqueSort=function(A){pt=A},this.setTransparentSort=function(A){St=A},this.getClearColor=function(A){return A.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(A=!0,j=!0,J=!0){let st=0;if(A){let it=!1;if(G!==null){let dt=G.texture.format;it=v.has(dt)}if(it){let dt=G.texture.type,xt=g.has(dt),Et=se.getClearColor(),At=se.getClearAlpha(),Ot=Et.r,qt=Et.g,Yt=Et.b;xt?(_[0]=Ot,_[1]=qt,_[2]=Yt,_[3]=At,W.clearBufferuiv(W.COLOR,0,_)):(x[0]=Ot,x[1]=qt,x[2]=Yt,x[3]=At,W.clearBufferiv(W.COLOR,0,x))}else st|=W.COLOR_BUFFER_BIT}j&&(st|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(st|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&W.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){e.removeEventListener("webglcontextlost",pm,!1),e.removeEventListener("webglcontextrestored",mm,!1),e.removeEventListener("webglcontextcreationerror",fm,!1),se.dispose(),Ze.dispose(),Rt.dispose(),_t.dispose(),mt.dispose(),oe.dispose(),ei.dispose(),Hr.dispose(),Kt.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",vm),ve.removeEventListener("sessionend",xm),tr.stop()},this.renderBufferDirect=function(A,j,J,st,it,dt){j===null&&(j=X);let xt=it.isMesh&&it.matrixWorld.determinant()<0,Et=(function(jt,ce,Ue,Ft,kt){ce.isScene!==!0&&(ce=X),Mt.resetTextureUnits();let wi=ce.fog,Nu=Ft.isMeshStandardMaterial||Ft.isMeshLambertMaterial||Ft.isMeshPhongMaterial?ce.environment:null,gl=G===null?I.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Wt.workingColorSpace,ha=Ft.isMeshStandardMaterial||Ft.isMeshLambertMaterial&&!Ft.envMap||Ft.isMeshPhongMaterial&&!Ft.envMap,qi=mt.get(Ft.envMap||Nu,ha),Wr=Ft.vertexColors===!0&&!!Ue.attributes.color&&Ue.attributes.color.itemSize===4,on=!!Ue.attributes.tangent&&(!!Ft.normalMap||Ft.anisotropy>0),Uu=!!Ue.morphAttributes.position,Xr=!!Ue.morphAttributes.normal,i_=!!Ue.morphAttributes.color,wm=Mi;Ft.toneMapped&&(G!==null&&G.isXRRenderTarget!==!0||(wm=I.toneMapping));let Em=Ue.morphAttributes.position||Ue.morphAttributes.normal||Ue.morphAttributes.color,n_=Em!==void 0?Em.length:0,zt=_t.get(Ft),er=M.state.lights;if(z===!0&&(b===!0||jt!==N)){let ye=jt===N&&Ft.id===q;Ht.setState(Ft,jt,ye)}let Ei=!1;Ft.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==er.state.version||zt.outputColorSpace!==gl||kt.isBatchedMesh&&zt.batching===!1?Ei=!0:kt.isBatchedMesh||zt.batching!==!0?kt.isBatchedMesh&&zt.batchingColor===!0&&kt.colorTexture===null||kt.isBatchedMesh&&zt.batchingColor===!1&&kt.colorTexture!==null||kt.isInstancedMesh&&zt.instancing===!1?Ei=!0:kt.isInstancedMesh||zt.instancing!==!0?kt.isSkinnedMesh&&zt.skinning===!1?Ei=!0:kt.isSkinnedMesh||zt.skinning!==!0?kt.isInstancedMesh&&zt.instancingColor===!0&&kt.instanceColor===null||kt.isInstancedMesh&&zt.instancingColor===!1&&kt.instanceColor!==null||kt.isInstancedMesh&&zt.instancingMorph===!0&&kt.morphTexture===null||kt.isInstancedMesh&&zt.instancingMorph===!1&&kt.morphTexture!==null||zt.envMap!==qi||Ft.fog===!0&&zt.fog!==wi?Ei=!0:zt.numClippingPlanes===void 0||zt.numClippingPlanes===Ht.numPlanes&&zt.numIntersection===Ht.numIntersection?(zt.vertexAlphas!==Wr||zt.vertexTangents!==on||zt.morphTargets!==Uu||zt.morphNormals!==Xr||zt.morphColors!==i_||zt.toneMapping!==wm||zt.morphTargetsCount!==n_||!!zt.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Ei=!0):Ei=!0:Ei=!0:Ei=!0:Ei=!0:(Ei=!0,zt.__version=Ft.version);let En=zt.currentProgram;Ei===!0&&(En=fl(Ft,ce,kt),O&&Ft.isNodeMaterial&&O.onUpdateProgram(Ft,En,zt));let Am=!1,jr=!1,Ou=!1,ue=En.getUniforms(),gi=zt.uniforms;if(et.useProgram(En.program)&&(Am=!0,jr=!0,Ou=!0),Ft.id!==q&&(q=Ft.id,jr=!0),zt.needsLights){let ye=(function(Zi,Bu){if(Zi.length===0)return null;if(Zi.length===1)return Zi[0].texture!==null?Zi[0]:null;y.setFromMatrixPosition(Bu.matrixWorld);for(let qr=0,r_=Zi.length;qr<r_;qr++){let zu=Zi[qr];if(zu.texture!==null&&zu.boundingBox.containsPoint(y))return zu}return null})(M.state.lightProbeGridArray,kt);zt.lightProbeGrid!==ye&&(zt.lightProbeGrid=ye,jr=!0)}if(Am||N!==jt){et.buffers.depth.getReversed()&&jt.reversedDepth!==!0&&(jt._reversedDepth=!0,jt.updateProjectionMatrix()),ue.setValue(W,"projectionMatrix",jt.projectionMatrix),ue.setValue(W,"viewMatrix",jt.matrixWorldInverse);let ye=ue.map.cameraPosition;ye!==void 0&&ye.setValue(W,B.setFromMatrixPosition(jt.matrixWorld)),yt.logarithmicDepthBuffer&&ue.setValue(W,"logDepthBufFC",2/(Math.log(jt.far+1)/Math.LN2)),(Ft.isMeshPhongMaterial||Ft.isMeshToonMaterial||Ft.isMeshLambertMaterial||Ft.isMeshBasicMaterial||Ft.isMeshStandardMaterial||Ft.isShaderMaterial)&&ue.setValue(W,"isOrthographic",jt.isOrthographicCamera===!0),N!==jt&&(N=jt,jr=!0,Ou=!0)}if(zt.needsLights&&(er.state.directionalShadowMap.length>0&&ue.setValue(W,"directionalShadowMap",er.state.directionalShadowMap,Mt),er.state.spotShadowMap.length>0&&ue.setValue(W,"spotShadowMap",er.state.spotShadowMap,Mt),er.state.pointShadowMap.length>0&&ue.setValue(W,"pointShadowMap",er.state.pointShadowMap,Mt)),kt.isSkinnedMesh){ue.setOptional(W,kt,"bindMatrix"),ue.setOptional(W,kt,"bindMatrixInverse");let ye=kt.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),ue.setValue(W,"boneTexture",ye.boneTexture,Mt))}kt.isBatchedMesh&&(ue.setOptional(W,kt,"batchingTexture"),ue.setValue(W,"batchingTexture",kt._matricesTexture,Mt),ue.setOptional(W,kt,"batchingIdTexture"),ue.setValue(W,"batchingIdTexture",kt._indirectTexture,Mt),ue.setOptional(W,kt,"batchingColorTexture"),kt._colorsTexture!==null&&ue.setValue(W,"batchingColorTexture",kt._colorsTexture,Mt));let Fu=Ue.morphAttributes;if(Fu.position===void 0&&Fu.normal===void 0&&Fu.color===void 0||ze.update(kt,Ue,En),(jr||zt.receiveShadow!==kt.receiveShadow)&&(zt.receiveShadow=kt.receiveShadow,ue.setValue(W,"receiveShadow",kt.receiveShadow)),(Ft.isMeshStandardMaterial||Ft.isMeshLambertMaterial||Ft.isMeshPhongMaterial)&&Ft.envMap===null&&ce.environment!==null&&(gi.envMapIntensity.value=ce.environmentIntensity),gi.dfgLUT!==void 0&&(gi.dfgLUT.value=(sn===null&&(sn=new He(W1,16,16,Jn,Hi),sn.name="DFG_LUT",sn.minFilter=ae,sn.magFilter=ae,sn.wrapS=di,sn.wrapT=di,sn.generateMipmaps=!1,sn.needsUpdate=!0),sn)),jr){if(ue.setValue(W,"toneMappingExposure",I.toneMappingExposure),zt.needsLights&&(Ai=Ou,(Yi=gi).ambientLightColor.needsUpdate=Ai,Yi.lightProbe.needsUpdate=Ai,Yi.directionalLights.needsUpdate=Ai,Yi.directionalLightShadows.needsUpdate=Ai,Yi.pointLights.needsUpdate=Ai,Yi.pointLightShadows.needsUpdate=Ai,Yi.spotLights.needsUpdate=Ai,Yi.spotLightShadows.needsUpdate=Ai,Yi.rectAreaLights.needsUpdate=Ai,Yi.hemisphereLights.needsUpdate=Ai),wi&&Ft.fog===!0&&le.refreshFogUniforms(gi,wi),le.refreshMaterialUniforms(gi,Ft,at,ot,M.state.transmissionRenderTarget[jt.id]),zt.needsLights&&zt.lightProbeGrid){let ye=zt.lightProbeGrid;gi.probesSH.value=ye.texture,gi.probesMin.value.copy(ye.boundingBox.min),gi.probesMax.value.copy(ye.boundingBox.max),gi.probesResolution.value.copy(ye.resolution)}ra.upload(W,bm(zt),gi,Mt)}var Yi,Ai;if(Ft.isShaderMaterial&&Ft.uniformsNeedUpdate===!0&&(ra.upload(W,bm(zt),gi,Mt),Ft.uniformsNeedUpdate=!1),Ft.isSpriteMaterial&&ue.setValue(W,"center",kt.center),ue.setValue(W,"modelViewMatrix",kt.modelViewMatrix),ue.setValue(W,"normalMatrix",kt.normalMatrix),ue.setValue(W,"modelMatrix",kt.matrixWorld),Ft.uniformsGroups!==void 0){let ye=Ft.uniformsGroups;for(let Zi=0,Bu=ye.length;Zi<Bu;Zi++){let qr=ye[Zi];Hr.update(qr,En),Hr.bind(qr,En)}}return En})(A,j,J,st,it);et.setMaterial(st,xt);let At=J.index,Ot=1;if(st.wireframe===!0){if(At=Xt.getWireframeAttribute(J),At===void 0)return;Ot=2}let qt=J.drawRange,Yt=J.attributes.position,Pt=qt.start*Ot,$t=(qt.start+qt.count)*Ot;dt!==null&&(Pt=Math.max(Pt,dt.start*Ot),$t=Math.min($t,(dt.start+dt.count)*Ot)),At!==null?(Pt=Math.max(Pt,0),$t=Math.min($t,At.count)):Yt!=null&&(Pt=Math.max(Pt,0),$t=Math.min($t,Yt.count));let Ee=$t-Pt;if(Ee<0||Ee===1/0)return;let xe;ei.setup(it,st,Et,J,At);let he=ji;if(At!==null&&(xe=Ct.get(At),he=fi,he.setIndex(xe)),it.isMesh)st.wireframe===!0?(et.setLineWidth(st.wireframeLinewidth*$()),he.setMode(W.LINES)):he.setMode(W.TRIANGLES);else if(it.isLine){let jt=st.linewidth;jt===void 0&&(jt=1),et.setLineWidth(jt*$()),it.isLineSegments?he.setMode(W.LINES):it.isLineLoop?he.setMode(W.LINE_LOOP):he.setMode(W.LINE_STRIP)}else it.isPoints?he.setMode(W.POINTS):it.isSprite&&he.setMode(W.TRIANGLES);if(it.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))he.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let jt=it._multiDrawStarts,ce=it._multiDrawCounts,Ue=it._multiDrawCount,Ft=At?Ct.get(At).bytesPerElement:1,kt=_t.get(st).currentProgram.getUniforms();for(let wi=0;wi<Ue;wi++)kt.setValue(W,"_gl_DrawID",wi),he.render(jt[wi]/Ft,ce[wi])}else if(it.isInstancedMesh)he.renderInstances(Pt,Ee,it.count);else if(J.isInstancedBufferGeometry){let jt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ce=Math.min(J.instanceCount,jt);he.renderInstances(Pt,Ee,ce)}else he.render(Pt,Ee)},this.compile=function(A,j,J=null){J===null&&(J=A),M=Rt.get(J),M.init(j),D.push(M),J.traverseVisible(function(it){it.isLight&&it.layers.test(j.layers)&&(M.pushLight(it),it.castShadow&&M.pushShadow(it))}),A!==J&&A.traverseVisible(function(it){it.isLight&&it.layers.test(j.layers)&&(M.pushLight(it),it.castShadow&&M.pushShadow(it))}),M.setupLights();let st=new Set;return A.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let dt=it.material;if(dt)if(Array.isArray(dt))for(let xt=0;xt<dt.length;xt++){let Et=dt[xt];_m(Et,J,it),st.add(Et)}else _m(dt,J,it),st.add(dt)}),M=D.pop(),st},this.compileAsync=function(A,j,J=null){let st=this.compile(A,j,J);return new Promise(it=>{function dt(){st.forEach(function(xt){_t.get(xt).currentProgram.isReady()&&st.delete(xt)}),st.size!==0?setTimeout(dt,10):it(A)}lt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Lu=null;function vm(){tr.stop()}function xm(){tr.start()}let tr=new g0;function Du(A,j,J,st){if(A.visible===!1)return;if(A.layers.test(j.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(j);else if(A.isLightProbeGrid)M.pushLightProbeGrid(A);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||L.intersectsSprite(A)){st&&E.setFromMatrixPosition(A.matrixWorld).applyMatrix4(F);let dt=oe.update(A),xt=A.material;xt.visible&&S.push(A,dt,xt,J,E.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||L.intersectsObject(A))){let dt=oe.update(A),xt=A.material;if(st&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),E.copy(A.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),E.copy(dt.boundingSphere.center)),E.applyMatrix4(A.matrixWorld).applyMatrix4(F)),Array.isArray(xt)){let Et=dt.groups;for(let At=0,Ot=Et.length;At<Ot;At++){let qt=Et[At],Yt=xt[qt.materialIndex];Yt&&Yt.visible&&S.push(A,dt,Yt,J,E.z,qt)}}else xt.visible&&S.push(A,dt,xt,J,E.z,null)}}let it=A.children;for(let dt=0,xt=it.length;dt<xt;dt++)Du(it[dt],j,J,st)}function ym(A,j,J,st){let{opaque:it,transmissive:dt,transparent:xt}=A;M.setupLightsView(J),z===!0&&Ht.setGlobalState(I.clippingPlanes,J),st&&et.viewport(H.copy(st)),it.length>0&&ml(it,j,J),dt.length>0&&ml(dt,j,J),xt.length>0&&ml(xt,j,J),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Mm(A,j,J,st){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[st.id]===void 0){let Yt=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[st.id]=new je(1,1,{generateMipmaps:!0,type:Yt?Hi:ai,minFilter:Si,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let it=M.state.transmissionRenderTarget[st.id],dt=st.viewport||H;it.setSize(dt.z*I.transmissionResolutionScale,dt.w*I.transmissionResolutionScale);let xt=I.getRenderTarget(),Et=I.getActiveCubeFace(),At=I.getActiveMipmapLevel();I.setRenderTarget(it),I.getClearColor(ht),ct=I.getClearAlpha(),ct<1&&I.setClearColor(16777215,.5),I.clear(),Z&&se.render(J);let Ot=I.toneMapping;I.toneMapping=Mi;let qt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),M.setupLightsView(st),z===!0&&Ht.setGlobalState(I.clippingPlanes,st),ml(A,J,st),Mt.updateMultisampleRenderTarget(it),Mt.updateRenderTargetMipmap(it),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Pt=0,$t=j.length;Pt<$t;Pt++){let Ee=j[Pt],{object:xe,geometry:he,material:jt,group:ce}=Ee;if(jt.side===ki&&xe.layers.test(st.layers)){let Ue=jt.side;jt.side=Be,jt.needsUpdate=!0,Sm(xe,J,st,he,jt,ce),jt.side=Ue,jt.needsUpdate=!0,Yt=!0}}Yt===!0&&(Mt.updateMultisampleRenderTarget(it),Mt.updateRenderTargetMipmap(it))}I.setRenderTarget(xt,Et,At),I.setClearColor(ht,ct),qt!==void 0&&(st.viewport=qt),I.toneMapping=Ot}function ml(A,j,J){let st=j.isScene===!0?j.overrideMaterial:null;for(let it=0,dt=A.length;it<dt;it++){let xt=A[it],{object:Et,geometry:At,group:Ot}=xt,qt=xt.material;qt.allowOverride===!0&&st!==null&&(qt=st),Et.layers.test(J.layers)&&Sm(Et,j,J,At,qt,Ot)}}function Sm(A,j,J,st,it,dt){A.onBeforeRender(I,j,J,st,it,dt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),it.onBeforeRender(I,j,J,st,A,dt),it.transparent===!0&&it.side===ki&&it.forceSinglePass===!1?(it.side=Be,it.needsUpdate=!0,I.renderBufferDirect(J,j,st,it,A,dt),it.side=Fr,it.needsUpdate=!0,I.renderBufferDirect(J,j,st,it,A,dt),it.side=ki):I.renderBufferDirect(J,j,st,it,A,dt),A.onAfterRender(I,j,J,st,it,dt)}function fl(A,j,J){j.isScene!==!0&&(j=X);let st=_t.get(A),it=M.state.lights,dt=M.state.shadowsArray,xt=it.state.version,Et=Kt.getParameters(A,it.state,dt,j,J,M.state.lightProbeGridArray),At=Kt.getProgramCacheKey(Et),Ot=st.programs;st.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?j.environment:null,st.fog=j.fog;let qt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;st.envMap=mt.get(A.envMap||st.environment,qt),st.envMapRotation=st.environment!==null&&A.envMap===null?j.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",gm),Ot=new Map,st.programs=Ot);let Yt=Ot.get(At);if(Yt!==void 0){if(st.currentProgram===Yt&&st.lightsStateVersion===xt)return Tm(A,Et),Yt}else Et.uniforms=Kt.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,J,Et),A.onBeforeCompile(Et,I),Yt=Kt.acquireProgram(Et,At),Ot.set(At,Yt),st.uniforms=Et.uniforms;let Pt=st.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Pt.clippingPlanes=Ht.uniform),Tm(A,Et),st.needsLights=(function($t){return $t.isMeshLambertMaterial||$t.isMeshToonMaterial||$t.isMeshPhongMaterial||$t.isMeshStandardMaterial||$t.isShadowMaterial||$t.isShaderMaterial&&$t.lights===!0})(A),st.lightsStateVersion=xt,st.needsLights&&(Pt.ambientLightColor.value=it.state.ambient,Pt.lightProbe.value=it.state.probe,Pt.directionalLights.value=it.state.directional,Pt.directionalLightShadows.value=it.state.directionalShadow,Pt.spotLights.value=it.state.spot,Pt.spotLightShadows.value=it.state.spotShadow,Pt.rectAreaLights.value=it.state.rectArea,Pt.ltc_1.value=it.state.rectAreaLTC1,Pt.ltc_2.value=it.state.rectAreaLTC2,Pt.pointLights.value=it.state.point,Pt.pointLightShadows.value=it.state.pointShadow,Pt.hemisphereLights.value=it.state.hemi,Pt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Pt.spotLightMatrix.value=it.state.spotLightMatrix,Pt.spotLightMap.value=it.state.spotLightMap,Pt.pointShadowMatrix.value=it.state.pointShadowMatrix),st.lightProbeGrid=M.state.lightProbeGridArray.length>0,st.currentProgram=Yt,st.uniformsList=null,Yt}function bm(A){if(A.uniformsList===null){let j=A.currentProgram.getUniforms();A.uniformsList=ra.seqWithValue(j.seq,A.uniforms)}return A.uniformsList}function Tm(A,j){let J=_t.get(A);J.outputColorSpace=j.outputColorSpace,J.batching=j.batching,J.batchingColor=j.batchingColor,J.instancing=j.instancing,J.instancingColor=j.instancingColor,J.instancingMorph=j.instancingMorph,J.skinning=j.skinning,J.morphTargets=j.morphTargets,J.morphNormals=j.morphNormals,J.morphColors=j.morphColors,J.morphTargetsCount=j.morphTargetsCount,J.numClippingPlanes=j.numClippingPlanes,J.numIntersection=j.numClipIntersection,J.vertexAlphas=j.vertexAlphas,J.vertexTangents=j.vertexTangents,J.toneMapping=j.toneMapping}tr.setAnimationLoop(function(A){Lu&&Lu(A)}),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(A){Lu=A,ve.setAnimationLoop(A),A===null?tr.stop():tr.start()},ve.addEventListener("sessionstart",vm),ve.addEventListener("sessionend",xm),this.render=function(A,j){if(j!==void 0&&j.isCamera!==!0)return void Tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(U===!0)return;O!==null&&O.renderStart(A,j);let J=ve.enabled===!0&&ve.isPresenting===!0,st=C!==null&&(G===null||J)&&C.begin(I,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ve.enabled!==!0||ve.isPresenting!==!0||C!==null&&C.isCompositing()!==!1||(ve.cameraAutoUpdate===!0&&ve.updateCamera(j),j=ve.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,j,G),M=Rt.get(A,D.length),M.init(j),M.state.textureUnits=Mt.getTextureUnits(),D.push(M),F.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),L.setFromProjectionMatrix(F,Ui,j.reversedDepth),b=this.localClippingEnabled,z=Ht.init(this.clippingPlanes,b),S=Ze.get(A,w.length),S.init(),w.push(S),ve.enabled===!0&&ve.isPresenting===!0){let dt=I.xr.getDepthSensingMesh();dt!==null&&Du(dt,j,-1/0,I.sortObjects)}Du(A,j,0,I.sortObjects),S.finish(),I.sortObjects===!0&&S.sort(pt,St),Z=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Z&&se.addToRenderList(S,A),this.info.render.frame++,z===!0&&Ht.beginShadows();let it=M.state.shadowsArray;if(Ut.render(it,A,j),z===!0&&Ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),(st&&C.hasRenderPass())===!1){let dt=S.opaque,xt=S.transmissive;if(M.setupLights(),j.isArrayCamera){let Et=j.cameras;if(xt.length>0)for(let At=0,Ot=Et.length;At<Ot;At++)Mm(dt,xt,A,Et[At]);Z&&se.render(A);for(let At=0,Ot=Et.length;At<Ot;At++){let qt=Et[At];ym(S,A,qt,qt.viewport)}}else xt.length>0&&Mm(dt,xt,A,j),Z&&se.render(A),ym(S,A,j)}G!==null&&k===0&&(Mt.updateMultisampleRenderTarget(G),Mt.updateRenderTargetMipmap(G)),st&&C.end(I),A.isScene===!0&&A.onAfterRender(I,A,j),ei.resetDefaultState(),q=-1,N=null,D.pop(),D.length>0?(M=D[D.length-1],Mt.setTextureUnits(M.state.textureUnits),z===!0&&Ht.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,w.pop(),S=w.length>0?w[w.length-1]:null,O!==null&&O.renderEnd()},this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,j,J){let st=_t.get(A);st.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),_t.get(A.texture).__webglTexture=j,_t.get(A.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:J,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,j){let J=_t.get(A);J.__webglFramebuffer=j,J.__useDefaultFramebuffer=j===void 0};let Q0=W.createFramebuffer();this.setRenderTarget=function(A,j=0,J=0){G=A,V=j,k=J;let st=null,it=!1,dt=!1;if(A){let xt=_t.get(A);if(xt.__useDefaultFramebuffer!==void 0)return et.bindFramebuffer(W.FRAMEBUFFER,xt.__webglFramebuffer),H.copy(A.viewport),Y.copy(A.scissor),K=A.scissorTest,et.viewport(H),et.scissor(Y),et.setScissorTest(K),void(q=-1);if(xt.__webglFramebuffer===void 0)Mt.setupRenderTarget(A);else if(xt.__hasExternalTextures)Mt.rebindTextures(A,_t.get(A.texture).__webglTexture,_t.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ot=A.depthTexture;if(xt.__boundDepthTexture!==Ot){if(Ot!==null&&_t.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(A)}}let Et=A.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(dt=!0);let At=_t.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(st=Array.isArray(At[j])?At[j][J]:At[j],it=!0):st=A.samples>0&&Mt.useMultisampledRTT(A)===!1?_t.get(A).__webglMultisampledFramebuffer:Array.isArray(At)?At[J]:At,H.copy(A.viewport),Y.copy(A.scissor),K=A.scissorTest}else H.copy(tt).multiplyScalar(at).floor(),Y.copy(P).multiplyScalar(at).floor(),K=T;if(J!==0&&(st=Q0),et.bindFramebuffer(W.FRAMEBUFFER,st)&&et.drawBuffers(A,st),et.viewport(H),et.scissor(Y),et.setScissorTest(K),it){let xt=_t.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt.__webglTexture,J)}else if(dt){let xt=j;for(let Et=0;Et<A.textures.length;Et++){let At=_t.get(A.textures[Et]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Et,At.__webglTexture,J,xt)}}else if(A!==null&&J!==0){let xt=_t.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xt.__webglTexture,J)}q=-1},this.readRenderTargetPixels=function(A,j,J,st,it,dt,xt,Et=0){if(!A||!A.isWebGLRenderTarget)return void Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){et.bindFramebuffer(W.FRAMEBUFFER,At);try{let Ot=A.textures[Et],qt=Ot.format,Yt=Ot.type;if(A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et),!yt.textureFormatReadable(qt))return void Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Yt))return void Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=A.width-st&&J>=0&&J<=A.height-it&&W.readPixels(j,J,st,it,we.convert(qt),we.convert(Yt),dt)}finally{let Ot=G!==null?_t.get(G).__webglFramebuffer:null;et.bindFramebuffer(W.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,j,J,st,it,dt,xt,Et=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){if(j>=0&&j<=A.width-st&&J>=0&&J<=A.height-it){et.bindFramebuffer(W.FRAMEBUFFER,At);let Ot=A.textures[Et],qt=Ot.format,Yt=Ot.type;if(A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et),!yt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Pt),W.bufferData(W.PIXEL_PACK_BUFFER,dt.byteLength,W.STREAM_READ),W.readPixels(j,J,st,it,we.convert(qt),we.convert(Yt),0);let $t=G!==null?_t.get(G).__webglFramebuffer:null;et.bindFramebuffer(W.FRAMEBUFFER,$t);let Ee=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await zg(W,Ee,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Pt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,dt),W.deleteBuffer(Pt),W.deleteSync(Ee),dt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,j=null,J=0){let st=Math.pow(2,-J),it=Math.floor(A.image.width*st),dt=Math.floor(A.image.height*st),xt=j!==null?j.x:0,Et=j!==null?j.y:0;Mt.setTexture2D(A,0),W.copyTexSubImage2D(W.TEXTURE_2D,J,0,0,xt,Et,it,dt),et.unbindTexture()};let t_=W.createFramebuffer(),e_=W.createFramebuffer();this.copyTextureToTexture=function(A,j,J=null,st=null,it=0,dt=0){let xt,Et,At,Ot,qt,Yt,Pt,$t,Ee,xe=A.isCompressedTexture?A.mipmaps[dt]:A.image;if(J!==null)xt=J.max.x-J.min.x,Et=J.max.y-J.min.y,At=J.isBox3?J.max.z-J.min.z:1,Ot=J.min.x,qt=J.min.y,Yt=J.isBox3?J.min.z:0;else{let qi=Math.pow(2,-it);xt=Math.floor(xe.width*qi),Et=Math.floor(xe.height*qi),At=A.isDataArrayTexture?xe.depth:A.isData3DTexture?Math.floor(xe.depth*qi):1,Ot=0,qt=0,Yt=0}st!==null?(Pt=st.x,$t=st.y,Ee=st.z):(Pt=0,$t=0,Ee=0);let he=we.convert(j.format),jt=we.convert(j.type),ce;j.isData3DTexture?(Mt.setTexture3D(j,0),ce=W.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Mt.setTexture2DArray(j,0),ce=W.TEXTURE_2D_ARRAY):(Mt.setTexture2D(j,0),ce=W.TEXTURE_2D),et.activeTexture(W.TEXTURE0),et.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,j.flipY),et.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),et.pixelStorei(W.UNPACK_ALIGNMENT,j.unpackAlignment);let Ue=et.getParameter(W.UNPACK_ROW_LENGTH),Ft=et.getParameter(W.UNPACK_IMAGE_HEIGHT),kt=et.getParameter(W.UNPACK_SKIP_PIXELS),wi=et.getParameter(W.UNPACK_SKIP_ROWS),Nu=et.getParameter(W.UNPACK_SKIP_IMAGES);et.pixelStorei(W.UNPACK_ROW_LENGTH,xe.width),et.pixelStorei(W.UNPACK_IMAGE_HEIGHT,xe.height),et.pixelStorei(W.UNPACK_SKIP_PIXELS,Ot),et.pixelStorei(W.UNPACK_SKIP_ROWS,qt),et.pixelStorei(W.UNPACK_SKIP_IMAGES,Yt);let gl=A.isDataArrayTexture||A.isData3DTexture,ha=j.isDataArrayTexture||j.isData3DTexture;if(A.isDepthTexture){let qi=_t.get(A),Wr=_t.get(j),on=_t.get(qi.__renderTarget),Uu=_t.get(Wr.__renderTarget);et.bindFramebuffer(W.READ_FRAMEBUFFER,on.__webglFramebuffer),et.bindFramebuffer(W.DRAW_FRAMEBUFFER,Uu.__webglFramebuffer);for(let Xr=0;Xr<At;Xr++)gl&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_t.get(A).__webglTexture,it,Yt+Xr),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_t.get(j).__webglTexture,dt,Ee+Xr)),W.blitFramebuffer(Ot,qt,xt,Et,Pt,$t,xt,Et,W.DEPTH_BUFFER_BIT,W.NEAREST);et.bindFramebuffer(W.READ_FRAMEBUFFER,null),et.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(it!==0||A.isRenderTargetTexture||_t.has(A)){let qi=_t.get(A),Wr=_t.get(j);et.bindFramebuffer(W.READ_FRAMEBUFFER,t_),et.bindFramebuffer(W.DRAW_FRAMEBUFFER,e_);for(let on=0;on<At;on++)gl?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qi.__webglTexture,it,Yt+on):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,qi.__webglTexture,it),ha?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Wr.__webglTexture,dt,Ee+on):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Wr.__webglTexture,dt),it!==0?W.blitFramebuffer(Ot,qt,xt,Et,Pt,$t,xt,Et,W.COLOR_BUFFER_BIT,W.NEAREST):ha?W.copyTexSubImage3D(ce,dt,Pt,$t,Ee+on,Ot,qt,xt,Et):W.copyTexSubImage2D(ce,dt,Pt,$t,Ot,qt,xt,Et);et.bindFramebuffer(W.READ_FRAMEBUFFER,null),et.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ha?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(ce,dt,Pt,$t,Ee,xt,Et,At,he,jt,xe.data):j.isCompressedArrayTexture?W.compressedTexSubImage3D(ce,dt,Pt,$t,Ee,xt,Et,At,he,xe.data):W.texSubImage3D(ce,dt,Pt,$t,Ee,xt,Et,At,he,jt,xe):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,dt,Pt,$t,xt,Et,he,jt,xe.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,dt,Pt,$t,xe.width,xe.height,he,xe.data):W.texSubImage2D(W.TEXTURE_2D,dt,Pt,$t,xt,Et,he,jt,xe);et.pixelStorei(W.UNPACK_ROW_LENGTH,Ue),et.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ft),et.pixelStorei(W.UNPACK_SKIP_PIXELS,kt),et.pixelStorei(W.UNPACK_SKIP_ROWS,wi),et.pixelStorei(W.UNPACK_SKIP_IMAGES,Nu),dt===0&&j.generateMipmaps&&W.generateMipmap(ce),et.unbindTexture()},this.initRenderTarget=function(A){_t.get(A).__webglFramebuffer===void 0&&Mt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Mt.setTextureCube(A,0):A.isData3DTexture?Mt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Mt.setTexture2DArray(A,0):Mt.setTexture2D(A,0),et.unbindTexture()},this.resetState=function(){V=0,k=0,G=null,et.reset(),ei.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var nt=(s,t,e)=>s+(t-s)*e,Ne=(s,t,e)=>Math.min(e,Math.max(t,s)),Dt=(s,t,e)=>{let i=Ne((e-s)/(t-s),0,1);return i*i*(3-2*i)};function Ye(s){let t=s.length,e=s[0].length-1;return i=>{if(i<=s[0][0])return s[0].slice(1);if(i>=s[t-1][0])return s[t-1].slice(1);let n=0;for(;s[n+1][0]<i;)n++;let r=s[Math.max(0,n-1)],a=s[n],o=s[n+1],h=s[Math.min(t-1,n+2)],l=o[0]-a[0],c=(i-a[0])/l,u=c*c,d=u*c,p=[];for(let f=1;f<=e;f++){let m=(o[f]-r[f])/Math.max(.001,o[0]-r[0])*l,v=(h[f]-a[f])/Math.max(.001,h[0]-a[0])*l;p.push((2*d-3*u+1)*a[f]+(d-2*u+c)*m+(-2*d+3*u)*o[f]+(d-u)*v)}return p}}var X1=2.35;function j1(s,t,e){let i=Math.cos(e),n=Math.sin(e),r=2/X1;return[s*Math.sign(i)*Math.abs(i)**r,t*Math.sign(n)*Math.abs(n)**r]}function al(s,t,e){let n=[],r=[0],a=[];for(let o=0;o<=160;o++)n.push(j1(s,t,Math.PI*o/160)),o&&r.push(r[o-1]+Math.hypot(n[o][0]-n[o-1][0],n[o][1]-n[o-1][1]));for(let o=0,h=0;o<=e;o++){let l=r[160]*o/e;for(;h<159&&r[h+1]<l;)h++;let c=(l-r[h])/Math.max(1e-6,r[h+1]-r[h]);a.push([nt(n[h][0],n[h+1][0],c),nt(n[h][1],n[h+1][1],c)])}return a}function T0(s,t,e,i){let n=new Nt,r=new Di;n.setAttribute("position",new vt(s,3)),n.setAttribute("uv",new vt(t,2)),n.setIndex(e),n.computeVertexNormals();for(let a of i){let o=new Jt(n,a);o.castShadow=o.receiveShadow=!0,r.add(o)}return r}function fe(s,t,e,i,n=!1){let r=[],a=[],o=[];for(let l=0;l<=s;l++)for(let c=0;c<=t;c++){let[u,d]=e(c/t,l/s,c,l);r.push(...u),a.push(...d)}for(let l=0;l<s;l++)for(let c=0;c<t;c++){let u=l*(t+1)+c,d=u+1,p=u+t+1,f=p+1;o.push(u,p,d,d,p,f)}let h=T0(r,a,o,i);if(n){let l=h.children[0].geometry.attributes.normal,c=new R,u=new R;for(let d=0;d<=s;d++){let p=d*(t+1),f=p+t;c.fromBufferAttribute(l,p).add(u.fromBufferAttribute(l,f)).normalize(),l.setXYZ(p,c.x,c.y,c.z),l.setXYZ(f,c.x,c.y,c.z)}}return h}var mi=(s,t,e,i=40)=>fe(s,i,(n,r)=>{let{a,b:o,x:h=0,y:l,z:c=0}=t(r),u=-n*Math.PI*2;return[[h+Math.cos(u)*a,l,c+Math.sin(u)*o],[n,1-r]]},[e],!0);function Vr(s,t,e,i=48,n=!1){let r=new Jt(new Pr(new Er(s.map(a=>new R(...a)),n),i,t,10,n),e);return r.castShadow=r.receiveShadow=!0,r}function bi({w:s,h:t,data:e},i=!1){let n=new He(e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),s,t);return Object.assign(n,{flipY:!0,generateMipmaps:!0,minFilter:Si,magFilter:ae,colorSpace:Oe,anisotropy:8,needsUpdate:!0}),i&&(n.wrapS=n.wrapT=Fn),n}function wn(s,t,e){let i=new Uint8ClampedArray(s*t*4);for(let n=0,r=0;n<t;n++)for(let a=0;a<s;a++,r+=4){let o=e(a,n);i[r]=o[0],i[r+1]=o[1],i[r+2]=o[2],i[r+3]=o[3]??255}return{w:s,h:t,data:i}}var bu=s=>[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)),q1=s=>`#${s.map(t=>Math.round(Ne(t,0,255)).toString(16).padStart(2,"0")).join("")}`,Te=(s,t)=>q1(bu(s).map(e=>t<0?e*(1+t):e+(255-e)*t)),Ti=s=>{let[t,e,i]=bu(s);return(t*.299+e*.587+i*.114)/255};function w0(s){let t=s|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ol=(s,t,e,i={})=>new Ir({map:s,side:e,roughness:t.roughness??.9,sheen:.25,sheenRoughness:.8,sheenColor:new gt(t.color),alphaTest:.5,alphaToCoverage:!0,blending:Oo,blendSrc:Qs,blendDst:$s,blendSrcAlpha:$s,blendDstAlpha:Qs,bumpMap:s,bumpScale:1.2,...i});var E0={type:"change"},Zp={type:"start"},C0={type:"end"},Tu=new Oi,A0=new ci,Y1=Math.cos(70*_u.DEG2RAD),Ie=new R,oi=2*Math.PI,re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yp=1e-6,wu=class extends Zs{constructor(t,e=null){super(t,e),this.state=re.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Mn.ROTATE,MIDDLE:Mn.DOLLY,RIGHT:Mn.PAN},this.touches={ONE:Sn.ROTATE,TWO:Sn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new _e,this._lastTargetPosition=new R,this._quat=new _e().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ur,this._sphericalDelta=new Ur,this._scale=1,this._panOffset=new R,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new R,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=J1.bind(this),this._onPointerDown=Z1.bind(this),this._onPointerUp=K1.bind(this),this._onContextMenu=rx.bind(this),this._onMouseWheel=tx.bind(this),this._onKeyDown=ex.bind(this),this._onTouchStart=ix.bind(this),this._onTouchMove=nx.bind(this),this._onMouseDown=$1.bind(this),this._onMouseMove=Q1.bind(this),this._interceptControlDown=sx.bind(this),this._interceptControlUp=ax.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(E0),this.update(),this.state=re.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ie.copy(e).sub(this.target),Ie.applyQuaternion(this._quat),this._spherical.setFromVector3(Ie),this.autoRotate&&this.state===re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=oi:i>Math.PI&&(i-=oi),n<-Math.PI?n+=oi:n>Math.PI&&(n-=oi),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ie.setFromSpherical(this._spherical),Ie.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ie.length();a=this._clampDistance(o*this._scale);let h=o-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Tu.origin.copy(this.object.position),Tu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tu.direction))<Y1?this.object.lookAt(this.target):(A0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tu.intersectPlane(A0,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yp||this._lastTargetPosition.distanceToSquared(this.target)>Yp?(this.dispatchEvent(E0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?oi/60*this.autoRotateSpeed*t:oi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ie.setFromMatrixColumn(e,0),Ie.multiplyScalar(-t),this._panOffset.add(Ie)}_panUp(t,e){this.screenSpacePanning===!0?Ie.setFromMatrixColumn(e,1):(Ie.setFromMatrixColumn(e,0),Ie.crossVectors(this.object.up,Ie)),Ie.multiplyScalar(t),this._panOffset.add(Ie)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;Ie.copy(n).sub(this.target);let r=Ie.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=n/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Z1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function J1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function K1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(C0),this.state=re.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function $1(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Mn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=re.DOLLY;break;case Mn.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=re.ROTATE}break;case Mn.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=re.PAN}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(Zp)}function Q1(s){switch(this.state){case re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function tx(s){this.enabled===!1||this.enableZoom===!1||this.state!==re.NONE||(s.preventDefault(),this.dispatchEvent(Zp),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(C0))}function ex(s){this.enabled!==!1&&this._handleKeyDown(s)}function ix(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Sn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=re.TOUCH_ROTATE;break;case Sn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=re.TOUCH_PAN;break;default:this.state=re.NONE}break;case 2:switch(this.touches.TWO){case Sn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=re.TOUCH_DOLLY_PAN;break;case Sn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=re.TOUCH_DOLLY_ROTATE;break;default:this.state=re.NONE}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(Zp)}function nx(s){switch(this._trackPointer(s),this.state){case re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=re.NONE}}function rx(s){this.enabled!==!1&&s.preventDefault()}function sx(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ax(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Eu=class extends Mr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new rn;t.deleteAttribute("uv");let e=new xn({side:Be}),i=new xn,n=new Nr(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let r=new Jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new br(t,i,6),o=new Zt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let h=new Jt(t,aa(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let l=new Jt(t,aa(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let c=new Jt(t,aa(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let u=new Jt(t,aa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Jt(t,aa(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Jt(t,aa(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function aa(s){return new Lr({color:0,emissive:16777215,emissiveIntensity:s})}var ox={hps:148.6,waist:103,crotch:84,hip:98,head:[159,179.4],ankle:9,body:[[80,16,10,-.5],[90,17,11,-.8],[98,16,10.4,-.4],[106,14.4,9.4,0],[116,15.2,10.2,.2],[126,16.8,11.4,.3],[133,17.4,10.6,0],[139,16.2,8.6,-.6],[143,11.5,7,-1],[146.5,7,6,-1.2],[150,5.7,5.7,-.8],[158,5.5,5.8,0]],arm:[[17,137,-.6],[20.6,124,-1],[22.6,110,-.8],[24,97,1],[25,85,3.4],[25.6,74,5]],armR:1,leg:[[7,9.6,3.7,4.6,-2.6],[22,9.5,4.7,5.4,-2.8],[34,9.3,5.6,6.3,-2.6],[46,9.1,5.5,6,-1.2],[54,9,6,6.5,-.8],[70,8.6,7.6,8.4,-.6],[84,8.3,8.3,10,-.6],[92,8,8.2,10,-.6]]},lx={hps:136,waist:98,crotch:77,hip:88,head:[146.4,165.4],ankle:8.4,body:[[73,15.6,10,-.8],[80,16.9,11,-1],[86,16.8,11,-1.2],[93,14.6,9.8,-.6],[100,12,8.6,0],[107,12.8,9.2,.3],[116,14.5,11.4,1.3],[122,14.3,9.7,.5],[127.4,13.2,7.9,-.4],[131,9.7,6.4,-.9],[134.2,6,5.5,-1.1],[137.6,4.8,5,-.7],[146,4.6,5.1,0]],arm:[[14.2,125.6,-.6],[17.4,113.4,-1],[19.6,101,-.8],[21.6,89,1],[23,78,3.2],[23.8,68,4.6]],armR:.84,leg:[[6.5,8.6,3.2,4,-2.4],[20,8.6,4.3,5,-2.6],[31,8.5,5.1,5.8,-2.4],[42,8.3,5,5.5,-1.2],[50,8.3,5.6,6.1,-.8],[64,8.1,7.4,8.1,-.6],[77,8,8,9.8,-.8],[85,7.8,8,9.8,-.8]]},Jp={};function Kp(s){if(Jp[s])return Jp[s];let t=s==="her"?lx:ox;return Jp[s]={...t,at:Ye(t.body),legAt:Ye(t.leg),gender:s}}var ll=()=>new wt.MeshPhysicalMaterial({color:"#e9e2d6",roughness:.6,clearcoat:.15,clearcoatRoughness:.6,side:wt.DoubleSide});function R0(s,{covered:t=!1,sleeve:e=0}={}){let i=Kp(s),n=new wt.Group,r=ll(),a=t?i.waist-3:i.body[0][0];n.add(mi(80,u=>{let d=nt(i.head[0]+.4,a,u),[p,f,m]=i.at(d);return{a:p,b:f,y:d,z:m}},r,48));let[o,h]=i.head,l=(h-o)/20.4,c=Ye([[-4.6,.4,.6,3.6],[-3.6,2.9,3.6,3],[-1.6,4.7,5.9,2.1],[1.5,5.9,7.7,1.3],[5,6.8,9,.6],[9,7.3,9.6,.1],[13,7.1,9.4,-.2],[16.6,5.7,7.6,-.5],[19,3.4,4.6,-.6],[20.4,.1,.1,-.6]]);n.add(mi(56,u=>{let d=nt(20.4,-4.6,u),[p,f,m]=c(d);return{a:p*l,b:f*l,y:o+d*l,z:m*l}},r,48));for(let u of[1,-1]){let d=new wt.CatmullRomCurve3(i.arm.map(v=>new wt.Vector3(v[0]*u,v[1],v[2]))),p=Ye([[0,5],[.25,4.3],[.5,3.6],[.75,2.8],[.9,2.35],[1,2.3]]),f=Math.min(.92,Math.max(0,e-9)/d.getLength()),m=f?0:.14;n.add(fe(56,28,(v,g)=>{let _=m?Math.min(1,g/m):1,x=nt(f,1,m?Math.max(0,(g-m)/(1-m)):g),y=d.getPointAt(x),S=p(x)[0]*i.armR*Math.sin(_*Math.PI/2),M=v*Math.PI*2,w=Math.cos(_*Math.PI/2);return[[y.x-u*w*2.4+Math.cos(M)*S,y.y+w*4.2*i.armR,y.z+Math.sin(M)*S],[v,g]]},[r],!0)),n.add(hx(i,u,r))}return n.add(cx(i,r,t)),n}function hx(s,t,e){let i=new wt.Group,n=s.armR,r=s.arm[s.arm.length-1],a=s.arm[s.arm.length-2],o=Ye([[0,1.5,2.2,0],[2,1.35,2.9,.2],[5.5,1.35,3.7,.5],[8,1.2,3.8,.7],[12,1.12,3.4,1],[15.4,1,2.8,1.3],[17.3,.75,1.8,1.4],[18,.08,.15,1.4]]);i.add(mi(36,c=>{let[u,d,p]=o(c*18);return{a:u*n,b:d*n,y:-c*18*n,z:p*n}},e,28));let h=Ye([[0,.9,1.1],[3,1,1.15],[6,.7,.8],[7.4,.06,.06]]),l=mi(18,c=>{let[u,d]=h(c*7.4);return{a:u*n,b:d*n,y:-c*7.4*n}},e,18);return l.position.set(-.3*t,-2.2*n,2.4*n),l.rotation.set(-.42,0,0),i.add(l),i.position.set(r[0]*t,r[1]+.8,r[2]),i.rotation.x=-Math.atan2(r[2]-a[2],a[1]-r[1])*.8,i}function cx(s,t,e){let i=new wt.Group,n=s.leg[0][0],r=e?s.crotch-9:s.leg[s.leg.length-1][0];for(let a of[1,-1])i.add(mi(56,o=>{let h=nt(r,n,o),[l,c,u,d]=s.legAt(h);return{a:c,b:u,x:a*l,y:h,z:d}},t,36));return i}var Au=[-8.6,17.4];function Cu(s,t,e){let i=new wt.Group,n=s.gender==="her"?.9:1,r=Ye([[0,1,1],[.06,2.6,4.6],[.2,3.1,7.4],[.38,3.1,8],[.6,3.8,5.6],[.78,4.3,3.4],[.92,3.6,2.2],[1,.4,.5]]);for(let a of[1,-1])i.add(fe(44,28,(o,h)=>{let l=nt(...Au,h)*n,[c,u]=r(h),d=o*Math.PI,p=Qp(h,t);return[[a*$p(s,l)+Math.cos(d)*c*n,p+Math.sin(d)**.8*u*n,l-1.4],[o,h]]},[e]));return i}var $p=(s,t)=>(s.gender==="her"?8.8:9.9)+(t>0?t*.1:0),Qp=(s,t)=>t*(1-Dt(.18,.7,s));var ux={tshirt:{len:69,sh:23,ch:26,hem:25.5,sl:22,sw:[21,17],neck:[9,9],rib:"neck"},polo:{len:69,sh:22.5,ch:25.5,hem:25,sl:22,sw:[20,16],neck:[8,7],collar:"shirt",placket:16,cuff:2.5},tank:{len:64,sh:17,ch:24,hem:24,sl:0,neck:[10,13]},longtee:{len:68,sh:23,ch:26,hem:25,sl:60,sw:[20,10],neck:[9,8],rib:"neck"},shirt:{len:75,sh:23,ch:26.5,hem:26,sl:61,sw:[22,12],neck:[8,7],collar:"shirt",placket:99,cuff:6.5,tail:!0,yoke:9,pocket:1},blouse:{len:62,sh:20,ch:25,hem:26,sl:57,sw:[22,14],neck:[8,8],collar:"shirt",placket:99,cuff:5,yoke:7},sweat:{len:67,sh:24.5,ch:28,hem:24,sl:60,sw:[23,11],neck:[9.5,7],rib:"all"},hoodie:{len:68,sh:24.5,ch:28.5,hem:24.5,sl:60,sw:[24,11],neck:[10,9],collar:"hood",rib:"all",kangaroo:!0},knit:{len:65,sh:23,ch:27,hem:24,sl:60,sw:[21,11],neck:[9.5,7.5],rib:"all",knit:!0},turtleneck:{len:65,sh:21.5,ch:25,hem:23.5,sl:60,sw:[19,10],neck:[7.5,3],collar:"turtle",rib:"all",knit:!0},cardigan:{len:66,sh:23.5,ch:28,hem:26,sl:60,sw:[22,11],neck:[9,5],rib:"all",knit:!0,open:[30,7],buttons:6},denimjk:{len:61,sh:23.5,ch:28,hem:25,sl:60,sw:[23,13],neck:[8.5,4],collar:"shirt",open:[8,6],buttons:6,cuff:5,band:5,flap:1,yoke:14},jacket:{len:74,sh:23.5,ch:27.5,hem:27,sl:61,sw:[22,14],neck:[8.5,4],collar:"tailored",open:[36,5],lapel:!0,buttons:2,pockets:"flap",vent:20,rough:.95},blouson:{len:63,sh:25,ch:29.5,hem:25,sl:61,sw:[25,12],neck:[8.5,4],collar:"stand",open:[10,5],zip:!0,rib:"hem",pockets:"slit",rough:.6},trench:{len:108,sh:24,ch:30,hem:36,sl:62,sw:[24,16],neck:[9,4],collar:"tailored",open:[40,6],lapel:!0,double:!0,belt:!0,buttons:5,pockets:"slit",vent:35,rough:.75},coat:{len:104,sh:24.5,ch:30,hem:33,sl:62,sw:[24,16],neck:[9,4],collar:"tailored",open:[42,6],lapel:!0,buttons:3,pockets:"flap",vent:30,rough:.97},down:{len:69,sh:25.5,ch:32,hem:28,sl:62,sw:[28,15],neck:[9,3],collar:"stand",open:[8,5],zip:!0,quilt:8,pockets:"slit",rough:.42},dressSleeveless:{len:102,sh:17,ch:23,waist:[40,20],hem:40,sl:0,neck:[10,12]},dressShort:{len:102,sh:20,ch:24,waist:[40,20.5],hem:41,sl:23,sw:[21,18],neck:[10,10]},dressLong:{len:114,sh:20,ch:24,waist:[40,21],hem:43,sl:57,sw:[20,12],neck:[9.5,8]}},dx={slacks:{len:101,rise:27,waist:40,thigh:30,knee:24,hem:19.5,crease:!0,rough:.85},chino:{len:99,rise:27,waist:41,thigh:31,knee:23,hem:18.5},jeans:{len:101,rise:27,waist:41,thigh:30,knee:22,hem:19,stitch:"#c08a45"},wide:{len:98,rise:30,waist:38,thigh:35,knee:33,hem:32,crease:!0},jogger:{len:96,rise:29,waist:38,thigh:32,knee:24,hem:13,rib:!0},shorts:{len:48,rise:28,waist:41,thigh:32,knee:30,hem:29}},px={miniskirt:{len:41,waist:34,hem:48,fold:.25},flareskirt:{len:62,waist:33,hem:66,fold:.8},longskirt:{len:84,waist:33,hem:62,fold:.7}};function em(s,t,e){let i=document.createElement("canvas");i.width=i.height=1e3;let n=i.getContext("2d",{willReadFrequently:!0}),r=(o,h)=>[t+o*s,e+h*s];return{c:i,g:n,P:r,path:(o,h=!0)=>{n.beginPath(),o.forEach((l,c)=>n[c?"lineTo":"moveTo"](...r(...l))),h&&n.closePath()},k:s}}function Ru(s,t,{color:e,pattern:i,texture:n,seed:r=1,knit:a=!1}){let o=document.createElement("canvas"),h=m=>Math.max(1,Math.round(m*t)),l=Ti(e)<.5,c=l?Te(e,.62):Ti(e)>.82&&i!=="floral"?"#3f4f72":Te(e,-.45);if(n){let m=h(26);return o.width=o.height=m,o.getContext("2d").drawImage(n,0,0,m,m),s.createPattern(o,"repeat")}let u={stripe:1.6,border:4,check:7,dot:3.4,floral:13}[i]||6,d=h(u)*(i==="dot"?2:1);o.width=o.height=d;let p=o.getContext("2d"),f=w0(r);if(p.fillStyle=e,p.fillRect(0,0,d,d),i==="stripe"&&(p.fillStyle=c,p.fillRect(0,0,Math.max(1.5,d*.22),d)),i==="border"&&(p.fillStyle=l?"#f3efe6":c,p.fillRect(0,d*.3,d,d*.36)),i==="check"&&(p.fillStyle=c,p.globalAlpha=.42,p.fillRect(0,0,d,d*.4),p.fillRect(0,0,d*.4,d),p.globalAlpha=.7,p.fillStyle=l?"#d9c9a8":"#a8473f",p.fillRect(0,d*.68,d,Math.max(1,d*.04)),p.fillRect(d*.68,0,Math.max(1,d*.04),d)),i==="dot"){p.fillStyle=c;for(let[m,v]of[[.25,.25],[.75,.75]])p.beginPath(),p.arc(m*d,v*d,d*.085,0,7),p.fill()}if(i==="floral"){let m="#6c8a5c",v=[Te(e,.75),Te(e,-.3),"#f4e3b4"];for(let g=0;g<9;g++){let _=(g%3+.3+f()*.4)*d/3,x=((g/3|0)+.3+f()*.4)*d/3,y=d*(.028+f()*.018),S=f()*6;p.fillStyle=m;for(let M of[0,2.4])p.beginPath(),p.ellipse(_+Math.cos(S+M)*y*2.6,x+Math.sin(S+M)*y*2.6,y*1.5,y*.6,S+M,0,7),p.fill();p.fillStyle=v[g%2];for(let M=0;M<5;M++)p.beginPath(),p.arc(_+Math.cos(S+M*1.257)*y,x+Math.sin(S+M*1.257)*y,y*.85,0,7),p.fill();p.fillStyle=v[2],p.beginPath(),p.arc(_,x,y*.5,0,7),p.fill()}}if(p.globalAlpha=1,i==="denim")for(let m=0;m<d*d*.3;m++){p.fillStyle=f()<.5?"rgba(255,255,255,.16)":"rgba(0,0,20,.16)";let v=f()*d,g=f()*d;p.fillRect(v,g,1,2.2)}if(a){p.strokeStyle="rgba(0,0,0,.13)",p.lineWidth=Math.max(1,t*.12);let m=d/Math.max(4,Math.round(u/.8));for(let v=0;v<d;v+=m)for(let g=0;g<d;g+=m)p.beginPath(),p.moveTo(v,g),p.lineTo(v+m/2,g+m*.7),p.lineTo(v+m,g),p.stroke()}return s.createPattern(o,"repeat")}var ee=(s,t,{c:e="rgba(0,0,0,.34)",w:i=.22,dash:n=null}={})=>{s.path(t,!1),s.g.setLineDash(n?n.map(r=>r*s.k):[]),s.g.strokeStyle=e,s.g.lineWidth=Math.max(1,i*s.k),s.g.stroke(),s.g.setLineDash([])},hl=(s,t,e,i,n)=>{s.g.fillStyle=n,s.g.beginPath(),s.g.arc(...s.P(t,e),i*s.k,0,7),s.g.fill(),s.g.strokeStyle="rgba(0,0,0,.4)",s.g.lineWidth=1,s.g.stroke()},cl=(s,t,e=.9)=>{s.g.save(),s.path(t),s.g.clip();let i=t.map(r=>r[0]),n=t.map(r=>r[1]);s.g.fillStyle="rgba(0,0,0,.05)",s.g.fill();for(let r=Math.min(...i);r<Math.max(...i);r+=e)ee(s,[[r,Math.min(...n)],[r,Math.max(...n)]],{c:"rgba(0,0,0,.2)",w:.24});s.g.restore()};function P0(s,t,e){let i=ux[s],n=e&&!s.startsWith("dress")&&s!=="blouse"?.9:1,r={...i,len:i.len*(n<1?.93:1),sh:i.sh*(n<1?.87:1),ch:i.ch*n,hem:i.hem*n,sl:i.sl*(e?.93:1),neck:[i.neck[0]*(e?.88:1),i.neck[1]]},a=r.sh+(r.sl?r.sl*.52+12:4),o=Math.min(930/r.len,480/a),h=em(o,500,30),{g:l}=h,c=4.4,u=e?22:25,d=r.sw||[0,0],p=r.waist?[[r.waist[1],r.waist[0]]]:[],f=[[r.neck[0],0],[r.sh,c],[r.sh-1.4,c+(u-c)*.5],[r.ch,u],...p.length?p.map(([N,H])=>[N,H]):[[nt(r.ch,r.hem,.4),nt(u,r.len,.4)]],...p.length?[[nt(r.waist[1],r.hem,.55),nt(r.waist[0],r.len,.5)]]:[],[r.hem,r.len]],m=f.map(([N,H])=>[-N,H]),v=[...f,...m.slice().reverse()],g=Ru(l,o,{...t,knit:r.knit}),_=Te(t.color,Ti(t.color)<.35?.22:-.28),x={c:Ti(t.color)<.3?"rgba(255,255,255,.2)":"rgba(0,0,0,.32)"},y=.5,S=[Math.sin(y),Math.cos(y)],M=[Math.cos(y),-Math.sin(y)],w=7,D=[];if(r.sl){let N=[r.sh,c],H=[r.ch,u],Y=[(N[0]+H[0])/2,(N[1]+H[1])/2];D.push([N,H]);for(let K=1;K<w;K++){let ht=K/(w-1),ct=nt(d[0],d[1],ht**.8)/2*(e?.92:1),Q=[Y[0]+S[0]*r.sl*ht,Y[1]+S[1]*(r.sl*ht)-3*ht];D.push([[Q[0]+M[0]*ct,Q[1]+M[1]*ct],[Q[0]-M[0]*ct,Q[1]-M[1]*ct]])}}for(let N of[1,-1])if(D.length){let H=[...D.map(K=>K[0]),...D.map(K=>K[1]).reverse()].map(([K,ht])=>[K*N,ht]);h.path(H),l.fillStyle=g,l.fill();let Y=(K,ht)=>{let ct=at=>{let pt=at*(w-1),St=Math.min(w-2,pt|0);return[0,1].map(tt=>[nt(D[St][tt][0],D[St+1][tt][0],pt-St)*N,nt(D[St][tt][1],D[St+1][tt][1],pt-St)])},Q=ct(K),ot=ct(ht);return[Q[0],Q[1],ot[1],ot[0]]};if(r.rib==="all"||r.rib==="hem"?cl(h,Y(1-6/r.sl,1)):r.cuff?ee(h,Y(1-r.cuff/r.sl,1).slice(0,2),x):ee(h,Y(1-2.4/r.sl,1).slice(0,2),{...x,dash:[.5,.3]}),r.quilt)for(let K=1;K<r.sl/r.quilt;K++)ee(h,Y(K*r.quilt/r.sl,1).slice(0,2),{...x,w:.5});if(s==="jacket")for(let K=0;K<3;K++){let ht=Y(1-(3+K*1.8)/r.sl,1);hl(h,nt(ht[0][0],ht[1][0],.16),nt(ht[0][1],ht[1][1],.16),.6,_)}}if(h.path(v),l.fillStyle=g,l.fill(),r.quilt)for(let N=7;N<r.len;N+=r.quilt)ee(h,[[-r.ch,N+1],[0,N],[r.ch,N+1]],{...x,w:.5});let C=r.rib==="all"||r.rib==="hem";C?cl(h,[[-r.hem-2,r.len-6],[r.hem+2,r.len-6],[r.hem,r.len],[-r.hem,r.len]]):r.band?ee(h,[[-r.hem-1,r.len-r.band],[r.hem+1,r.len-r.band]],x):ee(h,[[-r.hem-1,r.len-2.4],[r.hem+1,r.len-2.4]],{...x,dash:[.5,.3]});let[I,U]=r.collar==="shirt"&&!r.open?[r.neck[0]-1,Math.min(r.neck[1],4.2)]:r.neck,O=N=>Array.from({length:13},(H,Y)=>{let K=Math.PI*Y/12;return[Math.cos(K)*I,Math.sin(K)**.8*N]}),V=[],k=N=>{let[H,Y]=r.open;return N<H?nt(r.lapel?I-1:I,1.2,(N/H)**(r.lapel?.85:1.4)):r.buttons||r.zip?nt(1.2,Y,tm((N-H)/(r.len-H))):Y};if(r.open){let N=Array.from({length:22},(H,Y)=>r.len*Y/21);V.push([...N.map(H=>[k(H),H]),...N.slice().reverse().map(H=>[-k(H),H])]),V[0][0][1]=V[0].at(-1)[1]=-.5}else["turtle"].includes(r.collar)||V.push([[I,-1],...O(U),[-I,-1]]);if(r.rib==="neck"||C&&!r.open&&!r.collar){let H=O(U+2.2).map(([Y,K])=>[Y*(1+2.2/I),K]);cl(h,[...H,...O(U).reverse()],.8),ee(h,H,x)}if(r.open&&r.knit)for(let N of[1,-1]){let H=Array.from({length:22},(Y,K)=>r.len*K/21);ee(h,H.map(Y=>[N*(k(Y)+3),Y]),x)}if(r.lapel)for(let N of[1,-1]){let H=r.open[0],Y=[[I+1,1],[I+6.5,11],[I+3.2,12.4],[I+8.2,14.5],[1.6,H]];h.path([...Y.map(([K,ht])=>[K*N,ht]),...Array.from({length:8},(K,ht)=>{let ct=H*(1-ht/7);return[N*k(ct),ct]})]),l.save(),l.globalAlpha=.1,l.fillStyle=Ti(t.color)<.3?"#fff":"#000",l.fill(),l.restore(),ee(h,Y.map(([K,ht])=>[K*N,ht]),{...x,w:.4})}if(r.placket){let N=Math.min(r.len,U+r.placket);for(let Y of[-1.6,1.6])ee(h,[[Y,U-1],[Y,N]],x);let H=r.placket>50?7:3;for(let Y=0;Y<H;Y++)hl(h,0,nt(U+2,N-(H>3?10:3),Y/(H-1)),.55,"#efe9dc")}if(r.buttons)for(let N=0;N<r.buttons;N++){let[H]=r.open,Y=r.double?H-14+N%3*13:nt(H+1,Math.min(r.len-8,r.buttons<4?H+12*(r.buttons-1):r.len-5),r.buttons>1?N/(r.buttons-1):0),K=r.double?9:k(Y)+1.8;hl(h,K,Y,r.lapel?1.05:.75,_),r.double&&hl(h,-K,Y,1.05,_)}if(r.zip)for(let N of[1,-1])ee(h,Array.from({length:12},(H,Y)=>{let K=r.len*Y/11;return[N*(k(K)+.5),K]}),{c:"#a9a49a",w:.7});if(r.pocket){let H=u+1;ee(h,[[7,H],[7,H+11],[12,H+13],[17,H+11],[17,H],[7,H]],x)}if(r.kangaroo&&ee(h,[[-11,r.len-25],[11,r.len-25],[16,r.len-14],[16,r.len-6],[-16,r.len-6],[-16,r.len-14],[-11,r.len-25]],{...x,w:.32}),r.flap)for(let N of[1,-1]){ee(h,[[N*6,20],[N*18,20],[N*18,24],[N*12,26.5],[N*6,24],[N*6,20]],{...x,w:.35}),ee(h,[[N*r.ch,19],[N*k(19),19]],x);for(let H of[8,15])ee(h,[[N*H,27],[N*(H-2),r.len-r.band]],x)}if(r.pockets)for(let N of[1,-1]){let H=r.len>90?62:r.len-24;r.pockets==="flap"?(h.path([[N*11,H],[N*24,H+.8],[N*24,H+6],[N*11,H+5.4]]),l.save(),l.globalAlpha=.08,l.fillStyle="#000",l.fill(),l.restore(),ee(h,[[N*11,H],[N*24,H+.8],[N*24,H+6],[N*11,H+5.4],[N*11,H]],{...x,w:.35})):ee(h,[[N*14,H-4],[N*18,H+11]],{...x,w:.8})}if(r.belt){let H=Math.max(r.ch,30)+4;l.save(),h.path(v),l.clip(),h.path([[-H,46],[H,46],[H,51],[-H,51]]),l.fillStyle=Te(t.color,-.12),l.fill();for(let Y of[46,51])ee(h,[[-H,Y],[H,Y]],{...x,w:.4});l.restore()}r.waist&&ee(h,[[-r.waist[1]-2,r.waist[0]],[r.waist[1]+2,r.waist[0]]],{...x,w:.3}),l.fillStyle=Te(t.color,-.35);for(let N of V)l.save(),h.path(v),l.clip(),h.path(N),l.fill(),l.restore();let G=N=>h.P(...N),q=[h.P(-r.ch*.72,r.len*.62)[0],h.P(0,r.len*.62)[1],r.ch*.5*o,Math.min(12,r.len*.16)*o];return{canvas:h.c,plainCloth:Pu(t,o,r.knit),cm:o,spec:{kind:"upper",lengthCm:r.len,left:m.map(G),right:f.map(G),hemY:h.P(0,r.len)[1],sleeveRight:D.map(N=>N.map(G)),sleeveLeft:D.map(N=>N.map(([H,Y])=>G([-H,Y]))),openings:V.map(N=>N.map(G)),collarArea:[],patch:q,color:t.color,lining:Te(t.color,Ti(t.color)>.5?-.12:.1),roughness:r.rough??(r.knit?.96:.88),collar:{type:r.collar||"none",standCm:{turtle:4.5,stand:5,hood:4}[r.collar]||3.2,fallCm:r.collar==="turtle"?4.6:4.4,pointCm:7},back:{hem:r.tail?"tail":"straight",yokeCm:r.yoke||0,centerSeam:!!r.lapel,ventCm:r.vent||0},std:{quilt:r.quilt||0,rib:C,belt:!!r.belt}}}}var tm=s=>(s=Ne(s,0,1),s*s*(3-2*s));function I0(s,t,e){let i=dx[s],n=e?.9:1,r={...i,len:i.len*(e?.94:1),waist:i.waist*n,thigh:i.thigh*n,knee:i.knee*n,hem:i.hem*n},a=Math.min(940/r.len,9.4),o=em(a,500,25),{g:h}=o,l=Ru(h,a,t),c={c:r.stitch||(Ti(t.color)<.3?"rgba(255,255,255,.2)":"rgba(0,0,0,.32)")},u=r.waist/2+4.5,d=g=>nt(.15,s==="shorts"?2:4,Ne((g-r.rise)/(r.len-r.rise),0,1)),p=g=>g<r.rise+(r.len-r.rise)*.5?nt(r.thigh,r.knee,tm((g-r.rise)/((r.len-r.rise)*.5))):nt(r.knee,r.hem,(g-nt(r.rise,r.len,.5))/((r.len-r.rise)*.5)),f=[0,r.rise*.35,r.rise*.7,r.rise,...[.12,.28,.45,.62,.8,1].map(g=>nt(r.rise,r.len,g))],m=f.map(g=>g<=r.rise?[[nt(r.waist/2,Math.max(u,r.thigh),tm(g/r.rise)),g],[0,g]]:[[d(g)+p(g),g],[d(g),g]]);for(let g of[1,-1])o.path([...m.map(_=>_[0]),...m.map(_=>_[1]).reverse()].map(([_,x])=>[_*g,x])),h.fillStyle=l,h.fill(),h.strokeStyle=l,h.lineWidth=1.5,h.stroke(),r.rib?cl(o,[[d(r.len)-2,r.len-6],[d(r.len)+p(r.len-6)+2,r.len-6],[d(r.len)+p(r.len)+2,r.len],[d(r.len)-2,r.len]].map(([_,x])=>[_*g,x])):ee(o,[[g*(d(r.len)-1),r.len-2.6],[g*(d(r.len)+p(r.len)+1),r.len-2.6]],{...c,w:.26}),ee(o,s==="jeans"?[[g*9,4],[g*11,9],[g*(r.waist/2+2),11]]:[[g*(r.waist/2-4.5),4],[g*(r.waist/2+2),19]],{...c,w:.34}),r.crease&&ee(o,f.slice(2).map(_=>[g*(_<=r.rise?11:d(_)+p(_)/2),_]),{w:.3,c:Ti(t.color)<.3?"rgba(255,255,255,.14)":"rgba(0,0,0,.2)"});if(r.rib){cl(o,[[-r.waist/2-1,0],[r.waist/2+1,0],[r.waist/2+1,4],[-r.waist/2-1,4]]);for(let g of[1,-1])ee(o,[[g*1.4,3],[g*2.4,16]],{c:Te(t.color,Ti(t.color)<.4?.6:-.5),w:.55})}else{ee(o,[[-r.waist/2-1,3.8],[r.waist/2+1,3.8]],{...c,w:.3}),hl(o,0,1.9,.75,r.stitch||Te(t.color,-.3)),ee(o,[[2.6,3.8],[2.6,16],[0,20]],c);for(let g of[-12,-5,5,12])ee(o,[[g,-.2],[g,4.4]],{...c,w:.7})}ee(o,[[0,3.8],[0,r.rise]],{c:"rgba(0,0,0,.35)",w:.25});let v=g=>o.P(...g);return{canvas:o.c,plainCloth:Pu(t,a),cm:a,spec:{kind:"pants",lengthCm:r.len,waistY:v([0,0])[1],crotchY:v([0,r.rise])[1],hemY:v([0,r.len])[1],legRight:m.map(g=>g.map(v)),legLeft:m.map(g=>g.map(([_,x])=>v([-_,x]))),patch:[...v([d(r.rise+10)+4,r.rise+6]),14*a,10*a],cuffRib:!!r.rib,color:t.color,roughness:r.rough??.92}}}function L0(s,t,e){let i=px[s],n=Math.min(940/i.len,940/i.hem,14),r=em(n,500,25),{g:a}=r,o=[0,.25,.5,.75,1].map(c=>[nt(i.waist,i.hem,s==="miniskirt"?c**.8:c)/2,c*i.len]),h=o.map(([c,u])=>[-c,u]);r.path([...o,...h.slice().reverse()]),a.fillStyle=Ru(a,n,t),a.fill(),ee(r,[[-i.waist,3],[i.waist,3]],{w:.3}),ee(r,[[-i.hem/2,i.len-2.2],[i.hem/2,i.len-2.2]],{dash:[.5,.3]});let l=c=>r.P(...c);return{canvas:r.c,plainCloth:Pu(t,n),cm:n,spec:{kind:"skirt",lengthCm:i.len,left:h.map(l),right:o.map(l),hemY:l([0,i.len])[1],sleeveLeft:[],sleeveRight:[],openings:[],collarArea:[],patch:[...l([-8,i.len*.4]),16*n,14*n],fold:i.fold,color:t.color,lining:Te(t.color,-.2),roughness:.88,collar:{type:"none"},back:{hem:"straight"}}}}function Pu(s,t,e){let i=document.createElement("canvas");i.width=i.height=1e3;let n=i.getContext("2d");return n.fillStyle=Ru(n,t,{...s,knit:e}),n.fillRect(0,0,1e3,1e3),i}function D0(s,t){let e=Ti(t.color)<.35,i=[0,0,1e3,1e3],n=t.color,r={sneakers:{form:"sneaker",sole:"#f4f1ea",accent:e?"#f4f1ea":Ti(n)>.8?"#dcd7cc":"#ffffff",soleCm:3,roughness:.7},loafers:{form:"loafer",sole:"#201713",soleCm:1.8,heelCm:.8,roughness:.34},boots:{form:"boot",sole:"#201713",soleCm:2.4,heelCm:1.4,shaftCm:17,roughness:.42},sandals:{form:"sandal",sole:Te(n,-.35),soleCm:2,roughness:.6},pumps:{form:"pump",sole:"#2a2320",soleCm:.6,heelCm:6,roughness:.3,toe:"pointed"},rainshoes:{form:"boot",sole:Te(n,-.3),soleCm:2.2,heelCm:.6,shaftCm:15,roughness:.16}}[s];if(r)return{canvas:null,spec:{kind:"shoes",color:n,accent:Te(n,e?.3:-.3),heelCm:0,shaftCm:0,toe:"round",...r}};let a=Pu(t,s==="bag"?24:30,s==="beanie"||s==="scarf");return s==="bag"?{canvas:a,plain:!0,spec:{kind:"bag",body:i,patch:i,widthCm:34,heightCm:29,depthCm:11,handleCm:16,handles:2,handleColor:Te(n,-.2),color:n,roughness:.55}}:s==="scarf"?{canvas:a,spec:{kind:"scarf",patch:i,widthCm:30,lengthCm:170,fringeCm:5,color:n,roughness:.97}}:{canvas:a,spec:{kind:"hat",form:s==="cap"?"cap":"beanie",patch:i,accent:Te(n,-.2),heightCm:s==="cap"?13:17,brimCm:s==="cap"?7.5:0,foldCm:s==="cap"?0:6,rib:s!=="cap",color:n,roughness:.93}}}var mx=(s,t,e)=>{let i=!1;for(let n=0,r=e.length-1;n<e.length;r=n++)e[n][1]>t!=e[r][1]>t&&s<(e[r][0]-e[n][0])*(t-e[n][1])/(e[r][1]-e[n][1])+e[n][0]&&(i=!i);return i},Xi=(s,t)=>{if(t<=s[0][1])return s[0][0];for(let e=1;e<s.length;e++)if(t<=s[e][1])return nt(s[e-1][0],s[e][0],(t-s[e-1][1])/Math.max(1,s[e][1]-s[e-1][1]));return s[s.length-1][0]},fx=(s,t=2)=>{for(;t>0;t--)s=s.flatMap((e,i)=>{let n=s[(i+1)%s.length];return[[nt(e[0],n[0],.25),nt(e[1],n[1],.25)],[nt(e[0],n[0],.75),nt(e[1],n[1],.75)]]});return s};function im(s){let t=s.width,e=s.height,i=s.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,t,e).data;return(n,r)=>{n=Ne(n/1e3*t-.5,0,t-1.001),r=Ne(r/1e3*e-.5,0,e-1.001);let a=n|0,o=r|0,h=n-a,l=r-o,c=(o*t+a)*4,u=c+t*4,d=(1-h)*(1-l),p=h*(1-l),f=(1-h)*l,m=h*l;return[i[c]*d+i[c+4]*p+i[u]*f+i[u+4]*m,i[c+1]*d+i[c+5]*p+i[u+1]*f+i[u+5]*m,i[c+2]*d+i[c+6]*p+i[u+2]*f+i[u+6]*m,i[c+3]*d+i[c+7]*p+i[u+3]*f+i[u+7]*m]}}function ul(s,[t,e,i,n],r,a=192){let o=r?1:.42,h=i*o,l=n*o,c=t,u=e,d=1/0;if(!r)for(let y=0;y<=6;y++)for(let S=0;S<=6;S++){let M=t+(i-h)*S/6,w=e+(n-l)*y/6,D=0,C=0;for(let U=0;U<10;U++)for(let O=0;O<10;O++){let V=s(M+h*O/9,w+l*U/9),k=V[0]*.3+V[1]*.59+V[2]*.11;D+=k,C+=k*k}let I=C/100-(D/100)**2;I<d&&(d=I,c=M,u=w)}let p=[],f=20,m=new Float64Array((f+1)**2*4),v=[0,0,0];for(let y=0;y<a;y++)for(let S=0;S<a;S++){let M=s(c+h*S/a,u+l*y/a),w=(Math.round(y/a*f)*(f+1)+Math.round(S/a*f))*4;p.push(M);for(let D=0;D<3;D++)m[w+D]+=M[D],v[D]+=M[D]/(a*a);m[w+3]++}let g=(y,S,M)=>{let w=y/a*f,D=S/a*f,C=w|0,I=D|0,U=(O,V)=>{let k=(Math.min(f,V)*(f+1)+Math.min(f,O))*4;return m[k+M]/m[k+3]};return nt(nt(U(C,I),U(C+1,I),w-C),nt(U(C,I+1),U(C+1,I+1),w-C),D-I)},_=wn(a,a,(y,S)=>{let M=p[S*a+y];return r?M:[0,1,2].map(w=>v[w]*(1+(M[w]/Math.max(4,g(y,S,w))-1)*.8))}),x=y=>(y=Math.abs(y%2),Math.min(a-1,(y>1?2-y:y)*a|0));return{..._,mean:v,cover:o,at:(y,S)=>{let M=(x(S)*a+x(y))*4;return[_.data[M],_.data[M+1],_.data[M+2]]}}}function N0(s,t){if(!s.length)return()=>0;let e=1024,i=document.createElement("canvas");i.width=i.height=e;let n=i.getContext("2d",{willReadFrequently:!0});n.scale(e/1e3,e/1e3);for(let o of s){let h=fx(o);n.beginPath(),h.forEach((l,c)=>n[c?"lineTo":"moveTo"](...l)),n.closePath(),n.fill(),t?.(n,o)}let r=n.getImageData(0,0,e,e).data,a=(o,h)=>r[(h*e+o)*4+3];return(o,h)=>{o=Ne(o/1e3*e-.5,0,e-2),h=Ne(h/1e3*e-.5,0,e-2);let l=o|0,c=h|0;return nt(nt(a(l,c),a(l+1,c),o-l),nt(a(l,c+1),a(l+1,c+1),o-l),h-c)/255}}function dl(s){let{left:t,right:e,sleeveLeft:i,sleeveRight:n}=s,r=(t[0][1]+e[0][1])/2,a=s.lengthCm/(s.hemY-r),o=i.length>0,h=(l,c,u)=>d=>{let p=Xi(l,d);return!c.length||d<l[1][1]||d>c[0][1][1]?p:u(p,Xi([l[1],c[0][1]],d))};return{top:r,scale:a,xL:h(t,i,Math.min),xR:h(e,n,Math.max),armpitRow:o?(i[0][1][1]+(n[0]||i[0])[1][1])/2:t[Math.min(3,t.length-1)][1],shoulderRow:(t[1][1]+e[1][1])/2,rowOf:l=>nt(r,s.hemY,l)}}function gx(s,t,e,i){let n=i&&im(i.plainCloth),{scale:r,xL:a,xR:o,armpitRow:h,rowOf:l}=dl(s),c=s.lengthCm,u=n?ul(n,[0,0,12*i.cm,12*i.cm],!0):ul(t,s.patch,!1),d=s.patch[2]*r*u.cover,p=s.patch[3]*r*u.cover,f=u.mean,m=I=>Math.max(...I.map(U=>U[1])),v=[s.sleeveLeft,s.sleeveRight].filter(I=>I.length).map(I=>[...I.map(U=>U[0]),...I.map(U=>U[1]).reverse()]),g=N0(s.openings,(I,U)=>{if(m(U)>s.hemY-110){let O=U.filter(V=>V[1]>m(U)-6).map(V=>V[0]);I.fillRect(Math.min(...O),m(U)-6,Math.max(...O)-Math.min(...O),200)}}),_=N0(s.collarArea||[]),x=(I,U)=>U>h+12&&v.some(O=>mx(I,U,O)),y=(I,U,O)=>n?n(nt(o(U),a(U),I),U).slice(0,3):u.at((I-.5)*O/d+9.3,(U-l(0))*r/p),S=(I,U,O)=>{let V=l(U),k=a(V),G=o(V),q=(k+G)/2,N=O?g(nt(G,k,.012+I*.976),V):0,H=nt(G,k,.012+I*.976),Y=0;if(N>.99)return[...f,0];let K=(q-H)*.02,ht=V>=s.hemY-95,ct=()=>x(H,V)||!ht&&t(H,V)[3]<235;for(;Y<22&&ct();)H+=K,Y++;let Q=_(H,V),ot=Y>=22?[...y(I,V,(G-k)*r),255]:t(H,V);if(Q>0){let at=y(I,V,(G-k)*r);ot=[0,1,2].map(pt=>nt(ot[pt],at[pt],Q)).concat(ot[3])}return N?[ot[0],ot[1],ot[2],ot[3]*(1-N)]:ot[3]<250?[...t(nt(H,q,.04),Math.min(V-14,s.hemY-24)).slice(0,3),ot[3]]:ot},M=wn(e,e,(I,U)=>S((I+.5)/e,(U+.5)/e,!0)),w=s.back,D=s.std||{},C=wn(e,e,(I,U)=>{let O=(I+.5)/e,V=(U+.5)/e,k=l(V),G=V*c,q=(o(k)-a(k))*r,N=(O-.5)*q,H=y(O,k,q),Y=1-Dt(.02,.13,Math.min(O,1-O));if(Y>0&&!i){let ct=S(O,V,!1);ct[3]>200&&(H=H.map((Q,ot)=>nt(Q,ct[ot],Y)))}let K=1;w.yokeCm&&Math.abs(G-w.yokeCm)<.14&&(K=.78),w.centerSeam&&Math.abs(N)<.12&&(K=.74),w.ventCm&&Math.abs(N)<.22&&G>c-w.ventCm&&(K=.45),D.quilt&&Math.abs((G-7+D.quilt*50)%D.quilt)<.5&&(K=.72),D.rib&&G>c-6?K=(N*1.1+500)%1<.3?.8:.97:w.hem!=="tail"&&G>c-2.9&&G<c-2.65&&(K*=.86),D.belt&&G>46&&G<51&&(K=G<46.4||G>50.6?.6:.88);let ht=w.hem==="tail"?c-5*Math.min(1,(Math.abs(O-.5)*2)**2.4):c-(i?0:1.4);return[H[0]*K,H[1]*K,H[2]*K,Ne((ht-G)/.14+.5,0,1)*255]});return{fab:u,front:M,back:C}}function nm(s,t){let e=s.map(([o,h])=>[(o[0]+h[0])/2,(o[1]+h[1])/2]),i=[0];for(let o=1;o<s.length;o++)i.push(i[o-1]+Math.max(.01,Math.hypot(e[o][0]-e[o-1][0],e[o][1]-e[o-1][1])*t));let n=i[i.length-1],r=s.slice(1).reduce((o,h,l)=>o+Math.hypot(h[0][0]-s[l][0][0],h[0][1]-s[l][0][1]),0)*t,a=o=>{let h=o*n,l=0;for(;l<s.length-2&&i[l+1]<h;)l++;let c=Ne((h-i[l])/(i[l+1]-i[l]),0,1),u=(d,p)=>[nt(d[0],p[0],c),nt(d[1],p[1],c)];return[u(s[l][0],s[l+1][0]),u(s[l][1],s[l+1][1])]};return{station:a,len:nt(n,r,.75),width:o=>{let[h,l]=a(o);return Math.hypot(h[0]-l[0],h[1]-l[1])*t}}}function U0(s,t,e,i,n,r){let{station:a}=nm(s,t),o=192,h=n,l=220;if(r)return wn(o,h,(_,x)=>{let[y,S]=a(.995*((x+.5)/h)),M=nt(.03,.97,(_+.5)/o),w=e(nt(y[0],S[0],M),nt(y[1],S[1],M)),D=0;for(;w[3]<235&&D++<25;)M+=(.5-M)*.1,w=e(nt(y[0],S[0],M),nt(y[1],S[1],M));return w[3]<200?i.at(_/60,x/60):w.slice(0,3)});let c=Array.from({length:l},(_,x)=>{let[y,S]=a(x/l*.99),M=[0,0,0,0];for(let w=2;w<19;w++){let D=e(nt(y[0],S[0],w/20),nt(y[1],S[1],w/20));if(D[3]>235){for(let C=0;C<3;C++)M[C]+=D[C];M[3]++}}return M[3]?M.slice(0,3).map(w=>w/M[3]):i.mean}),u=[0,1,2].map(_=>c.reduce((x,y)=>x+y[_],0)/l),d=(_,x)=>{let y=_*(l-1),S=Math.min(l-2,y|0);return Ne(u[x]/Math.max(1,nt(c[S][x],c[S+1][x],y-S)),.7,1.5)**.95},p=c.map(_=>Math.max(..._)-Math.min(..._)),f=p.map((_,x)=>{let y=p.slice(Math.max(0,x-19),x+20).sort((S,M)=>S-M);return x<l*.72&&Math.abs(_-y[y.length>>1])>9}).map((_,x,y)=>{if(!_)return!1;let S=x,M=x;for(;y[S-1];)S--;for(;y[M+1];)M++;return M-S<11}),m=f.map((_,x)=>f.slice(Math.max(0,x-3),x+4).some(Boolean)),v=c.map((_,x)=>{for(let y=0;y<50;y++){if(x-y>=0&&!m[x-y])return x-y;if(x+y<l&&!m[x+y])return x+y}return x}),g=_=>{let x=Math.min(l-1,_*l|0);return v[x]===x?_:Ne(2*(v[x]+.5)/l-_,0,1)};return wn(o,h,(_,x)=>{let y=g((x+.5)/h),[S,M]=a(.99*y),w=nt(.03,.97,(_+.5)/o),D=e(nt(S[0],M[0],w),nt(S[1],M[1],w)),C=0;for(;D[3]<235&&C++<25;)w+=(.5-w)*.1,D=e(nt(S[0],M[0],w),nt(S[1],M[1],w));return D[3]<200?i.at(_/60,x/60):[0,1,2].map(I=>D[I]*d(y,I))})}function _x(s,t,e,i){let n=s.lengthCm/(s.hemY-s.waistY),r=i&&im(i.plainCloth),a=r?ul(r,[0,0,12*i.cm,12*i.cm],!0):ul(t,s.patch,!1),o={fab:a};for(let[d,p]of[["right",s.legRight],["left",s.legLeft]]){let f=p.map(v=>v[0]),m=p.map(v=>v[1]);o[d]=wn(e>>1,e,(v,g)=>{let _=nt(s.waistY,s.hemY,(g+.5)/e),x=Xi(f,_),y=Xi(m,_),S=nt(.015,.99,(v+.5)/(e>>1)),M=t(nt(x,y,S),_),w=0;for(;M[3]<235&&w++<25;)S+=(.5-S)*.1,M=t(nt(x,y,S),Math.min(_,s.hemY-6));return M[3]<200?a.at(v/60,g/60):M.slice(0,3)})}let h=s.patch[2]*n*a.cover,l=s.patch[3]*n*a.cover,c=(s.crotchY-s.waistY)*n,u=wn(e>>1,e,(d,p)=>{let f=(p+.5)/e*s.lengthCm,m=(d+.5)/(e>>1)*25,v=r?r(500+m*i.cm,25+f*i.cm).slice(0,3):a.at(m/h+4.2,f/l),g=1;return Math.abs(f-3.9)<.16&&!s.cuffRib&&(g=.72),!s.cuffRib&&f>9&&f<22&&m>7&&m<19&&(Math.abs(f-9.2)<.22||Math.abs(m-7.2)<.16||Math.abs(m-18.8)<.16||Math.abs(f-21.8)<.2)&&(g=.74),f>s.lengthCm-2.7&&f<s.lengthCm-2.45&&(g=.8),f<c&&m>24.7&&(g=.7),v.map(_=>_*g)});return{...o,back:u}}function O0(s,t,e,i){if(!t)return{};let n=im(t);if(s.kind==="pants")return _x(s,n,e,i);if(s.kind==="upper"||s.kind==="skirt"){let a=gx(s,n,e,i),{scale:o}=dl(s);return s.sleeveRight.length&&(a.right=U0(s.sleeveRight,o,n,a.fab,e,i)),s.sleeveLeft.length&&(a.left=U0(s.sleeveLeft,o,n,a.fab,e,i)),a}let r={fab:ul(n,s.patch,!!i)};if(s.kind==="bag"){let[a,o,h,l]=s.body,c=bu(s.color);r.front=wn(e>>1,e>>1,(u,d)=>{let p=(u+.5)/(e>>1),f=(d+.5)/(e>>1),m=n(a+h*p,o+l*f),v=0;for(;m[3]<235&&v++<25;)p+=(.5-p)*.06,f+=(.5-f)*.06,m=n(a+h*p,o+l*f);return m[3]<200?c:m.slice(0,3)})}return r}var vx=["fab","front","back","right","left"];async function F0(s){let t=vx.filter(l=>s[l]);if(!t.length)return null;let e=Math.max(...t.map(l=>s[l].w)),i=t.reduce((l,c)=>l+s[c].h,0),n=document.createElement("canvas");n.width=e*2,n.height=i;let r=n.getContext("2d"),a=0,o={};for(let l of t){let{w:c,h:u,data:d}=s[l],p=r.createImageData(c,u),f=r.createImageData(c,u);for(let m=0;m<d.length;m+=4)p.data[m]=d[m],p.data[m+1]=d[m+1],p.data[m+2]=d[m+2],p.data[m+3]=f.data[m+3]=255,f.data[m]=f.data[m+1]=f.data[m+2]=d[m+3];r.putImageData(p,0,a),r.putImageData(f,e,a),o[l]=[c,u,a],a+=u}let h=await new Promise(l=>n.toBlob(l,"image/webp",.92));return h&&{blob:h,W:e,map:o}}async function B0({blob:s,W:t,map:e}){let i=await createImageBitmap(s),n=document.createElement("canvas");n.width=i.width,n.height=i.height;let r=n.getContext("2d",{willReadFrequently:!0}),a={};r.drawImage(i,0,0),i.close?.();for(let[o,[h,l,c]]of Object.entries(e)){let{data:u}=r.getImageData(0,c,h,l),d=r.getImageData(t,c,h,l).data;for(let p=0;p<u.length;p+=4)u[p+3]=d[p];a[o]={w:h,h:l,data:u}}return a}var pl=64,$n=84,oa=(s,t)=>s/(Math.PI*(3*(t+1)-Math.sqrt((3*t+1)*(t+3)))),xx=(s,t)=>new wt.MeshStandardMaterial({color:s.lining||s.color,side:t,roughness:.75});function yx(s,t,e){let i=new Uint8ClampedArray(s.data),n=new wt.Color(t.lining||t.color).convertLinearToSRGB();for(let r=0;r<i.length;r+=4)i[r]=n.r*255,i[r+1]=n.g*255,i[r+2]=n.b*255;return new wt.MeshStandardMaterial({map:bi({...s,data:i}),side:e,roughness:.75,alphaTest:.5})}function k0(s,t,e,i,n,r){let a=[bi(i.front),bi(i.back)];for(let o of[1,-1])s.add(fe(t.length-1,pl,(h,l,c,u)=>{let d=t[u],[p,f]=d.h[o>0?c:pl-c],m=r(h,l,o,p,d)*Math.sin(Math.PI*c/pl);return[[p*(1+m*.012),d.y+n(p,d.y),d.z+o*(f+m)],[h,1-l]]},[ol(a[o>0?0:1],e,wt.BackSide),yx(o>0?i.front:i.back,e,wt.FrontSide)]))}var rm=(s,t)=>{for(;t>0;t--){let e=s.map(i=>[i.a,i.b]);for(let i=1;i<s.length-1;i++)s[i].a=(e[i-1][0]+2*e[i][0]+e[i+1][0])/4,s[i].b=(e[i-1][1]+2*e[i][1]+e[i+1][1])/4}},z0=s=>s<7?nt(.84,1,Math.sin(s/7*Math.PI/2)):1;function Mx(s,t){for(let e of["a","b"]){let i=t;for(let n=t;n<s.length;n++)s[n][e]>=s[i][e]&&(i=n);for(let n=t+1;n<i;n++)s[n][e]=Math.max(s[n][e],nt(s[t][e],s[i][e],(n-t)/(i-t))-.5);for(let n=i+1;n<s.length;n++)s[n][e]=Math.max(s[n][e],s[i][e]-.08*(n-i))}}var G0=s=>t=>{let e=0;for(;e<s.length-1&&s[e+1].y>t;)e++;return s[e]};function sm(s,t,e,{layer:i=0,over:n=null,under:r=null,into:a=null}={}){let{top:o,scale:h,xL:l,xR:c,armpitRow:u,shoulderRow:d,rowOf:p}=dl(t),f=.7+i*1.1,m=t.sleeveLeft.length||t.sleeveRight.length,v=s.hps,g=6,_=Math.min(t.lengthCm,v-g),x=_/t.lengthCm,y=N=>{let H=p(N),Y=(c(H)-l(H))*h,K=v+i*.5-(H-o)*h*x,[ht,ct,Q]=s.at(K),ot=Dt(d,u,H),at=nt(.66,.8,Dt(s.crotch,30,K)),pt=oa(2*Y,at)*.97,St=nt(Y/2*.985,pt,ot),tt=nt(Math.max(ct+f,ct*.7+i),pt*at,ot);if(m&&(St-=2.2*Dt(o,d,H)*(1-Dt(nt(d,u,.55),u,H))),St=Math.max(St,ht+f*.6),tt=Math.max(tt,ct+f),K<s.crotch){let[P,T,L]=s.legAt(K);St=Math.max(St,P+T+f),tt=Math.max(tt,L+f+2)}if(r&&K<r.top+2){let P=r.at(K);St=Math.max(St,P.a+.9+i*.5),tt=Math.max(tt,P.b+Math.abs(P.z-Q*.8)+1+i*.5)}if(a&&K<a.top+1){let P=a.at(Math.min(K,a.top));St=Math.min(St,P.a-.5),tt=Math.min(tt,P.b-.5)}if(n&&K>n.bottom){let P=n.at(K);St=Math.min(St,P.a-.9),tt=Math.min(tt,P.b-.9)}return{y:K,a:St,b:tt,z:Q*.8}},S=Array.from({length:$n+1},(N,H)=>y(H/$n));!a&&t.lengthCm<92&&Mx(S,S.findIndex((N,H)=>p(H/$n)>u));let M=S.map(N=>[N.a,N.b]);rm(S,6),S.forEach((N,H)=>{N.a=Math.max(N.a,M[H][0]-.25),N.b=Math.max(N.b,M[H][1]-.25)}),rm(S,1),S.forEach(N=>{N.h=al(N.a,N.b,pl)});let w=(N,H)=>-.13*Math.max(0,Math.abs(N)-8)*Dt(v-48,v-8,H),D=t.std?.quilt||0,C=t.lengthCm>90?1:0,I=new wt.Group;k0(I,S,t,e,w,(N,H,Y,K)=>{let ht=H*t.lengthCm;return Math.sin(N*19+i*2+Y)*.32*Dt(.45,1,H)+Math.sin(N*11+H*5)*.16*Dt(.2,.6,H)+(C?Math.cos(K*.62)*1.1*Dt(.5,1,H):0)+(D?Math.abs(Math.sin(Math.PI*(ht-7)/D))**.6*.95:0)});let O=[],V=y((d-o)/(t.hemY-o)),k=V.y+w(V.a,V.y),G=s.armR;for(let N of[1,-1]){let H=N>0?t.sleeveRight:t.sleeveLeft,Y=N>0?e.right:e.left;if(!H.length||!Y)continue;let{len:K,width:ht}=nm(H,h),ct=Math.min(ht(0)*.39,9.4*nt(.75,1,G)+i),Q=new wt.Vector3(V.a+.5-.5*ct,k-.05-.86*ct,V.z),ot=new wt.CatmullRomCurve3([Q,...s.arm.slice(1).map(P=>new wt.Vector3(...P))],!1,"centripetal"),at=ot.getLength(),pt=Math.min(K,at+(i?-1.2:.6)),St=P=>{let T=P*pt,L=Math.min(1,T/at),z=ot.getPointAt(L),b=ot.getTangentAt(L);T>at&&z.addScaledVector(b,T-at),z.x-=3*(1-Dt(0,7,T));let F=b.clone().lerp(new wt.Vector3(.86,-.5,0),1-Dt(0,15,T)).normalize(),B=new wt.Vector3(0,0,1).addScaledVector(F,-F.z).normalize(),E=new wt.Vector3().crossVectors(B,F).normalize();return E.x<0&&E.negate(),z.addScaledVector(E,(1-z0(T))*ct+1*(1-Dt(2,12,T))),{p:z,fwd:B,out:E}},tt=P=>{let T=P*pt,L=nt(1.12,1.02,Dt(0,16,T)),z=Math.max(oa(2*ht(P)*.97,L),nt(5.4,3.1,Dt(0,48,T))*G+f*.5),b=z*L,F=z;if(T<12&&(b=nt(ct,b,Dt(0,12,T))),D){let E=1+.07*Math.abs(Math.sin(Math.PI*T/D))**.6;b*=E,F*=E}if(n){let E=n.sleeve(T);E&&(b=Math.min(b,E.h-.6),F=Math.min(F,E.w-.6))}let B=z0(T);return{h:b*B,w:F*nt(B,1,.4)}};O.push({len:pt,radii:tt}),I.add(fe(66,48,(P,T)=>{let{p:L,fwd:z,out:b}=St(T),{h:F,w:B}=tt(T),E=P*Math.PI*2,X=T*pt,Z=1+(Math.sin(X*.9+Math.cos(E)*2)*.02+Math.sin(X*.47+E*2)*.018)*Dt(6,16,X)*(1-Dt(pt-7,pt-3,X)),$=L.addScaledVector(b,Math.cos(E)*F*Z).addScaledVector(z,Math.sin(E)*B*Z);return[[N*$.x,$.y,$.z],[P<.5?P*2:2-P*2,1-T]]},[ol(bi(Y),t,N>0?wt.BackSide:wt.FrontSide),xx(t,N>0?wt.FrontSide:wt.BackSide)],!0))}let q=Sx(s,t,e,S,i);return q&&I.add(q),{root:I,shape:{top:v,bottom:S[$n].y+4,at:G0(S),sleeveLen:O.length===2?Math.min(O[0].len,O[1].len):0,sleeve:N=>O[0]&&N<O[0].len?O[0].radii(N/O[0].len):null}}}function Sx(s,t,e,i,n){let r=t.collar;if(!r||r.type==="none"||!e.fab)return null;let a=bi(e.fab,!0);a.repeat.set(4,.8);let o=new wt.MeshPhysicalMaterial({map:a,side:wt.DoubleSide,roughness:t.roughness??.9,sheen:.25,sheenColor:new wt.Color(t.color),bumpMap:a,bumpScale:1}),h=s.hps,l=s.at(h+2)[0]+1.2,c=s.at(h)[2]*.8;if(r.type==="turtle"){let g=l-.3+n*.3,_=Math.max(3,r.standCm)+1.5;return mi(26,x=>{let y=Math.abs(x-.42)/(x<.42?.42:.58),S=h-2+_*1.25*(1-y**1.6)-(x>.42?.6:1.4)*y,M=x<.42?g:g+.75*Math.sin(Math.min(1,y*2)*Math.PI/2)+y*1.1;return{a:M+(x<.42?y*1.6:0),b:M+.5+(x<.42?y*1.4:0),y:S,z:c+.3}},o,56)}if(r.type==="hood")return fe(56,28,(g,_)=>{let x=(_-.5)*2*2.55,y=Math.abs(x)/2.55,S=g*Math.PI*2,M=1-Dt(.3,1,y),w=l+1.6+M*3.2,D=nt(1.1,3.9,M),C=nt(1,3.3,M),I=w+Math.cos(S)*D,U=h+1.6-5.4*Dt(.35,1,y)-M*1.2+Math.sin(S)*C-Math.max(0,Math.cos(S))*M*2.6;return[[Math.sin(x)*I,U,c-Math.cos(x)*I+Dt(.4,1,y)*1.4],[_*1.5,g]]},[o],!1);let u=r.type==="tailored",d=r.standCm||3,p=r.type==="stand"?0:r.fallCm||4,f=r.pointCm||6,m=u?1.82:r.type==="stand"?Math.PI-.2:Math.PI-.05,v=Math.max(l-.2,u?Math.min(i[0].a,l+2.4):0)+n*.3;return fe(16,72,(g,_)=>{let x=(g-.5)*2*m*(u||_<.32?1:1-.13*(_-.32)/.68),y=Math.abs(x)/Math.PI,S=Dt(.45,1,y),M=u?Dt(.4,m/Math.PI,y):0,w=u?4.6*Dt(.26,.58,y):4.6*S**1.2,D=h+(u?-.7:.5)+n*.8-w,C=d*(u?1-.82*M:nt(1,.8,S)),I=u?(p+.4)*(1-.45*M):nt(p,f,Dt(.72,1,y)),U=.32,O,V;if(_<U||!p){let k=p?_/U:_;O=v-.35*k,V=D+C*k}else{let k=(_-U)/(1-U),G=Math.sin(Math.min(1,k*3)*Math.PI/2);O=v-.35+.75*G+k*I*(u?nt(.5,.62,M):nt(.42,.3,S)),V=D+C+.25*Math.sin(k*Math.PI)-k*I*.92}return[[Math.sin(x)*O,V,c-Math.cos(x)*O*(u?.98:1.02)+(u?0:S*(1.6+(_>U?1.6*(_-U):0)))],[g,_]]},[o])}function V0(s,t,e){let{top:i,scale:n,xL:r,xR:a,rowOf:o}=dl(t),h=s.waist,l=Math.min(t.lengthCm,h-10),c=l/t.lengthCm,u=t.fold||0,d=Array.from({length:$n+1},(m,v)=>{let g=o(v/$n),_=h-(g-i)*n*c,x=(h-_)/l,y=nt(.68,.86,x),S=(a(g)-r(g))*n,M=oa(2*S,y),[w,D,C]=s.at(_);if(_<s.crotch){let[I,U,O]=s.legAt(_);w=I+U,D=O+1.5,C=-.8}return{y:_,k:x,a:Math.max(M,w+.7),b:Math.max(M*y,D+.7),z:C*.8}});rm(d,5),d.forEach(m=>{m.h=al(m.a,m.b,pl)});let p=new wt.Group,f=Ne((d[$n].a-d[0].a)/14,0,1);return k0(p,d,t,e,()=>0,(m,v,g)=>(Math.sin(m*31+g*1.3)+.45*Math.sin(m*17+1))*u*(.4+f*1.5)*Dt(.12,1,v)),{root:p,shape:{top:h,bottom:d[$n].y,at:G0(d)}}}function H0(s,t,e,i=null){let{waistY:n,crotchY:r,hemY:a}=t,o=t.lengthCm/(a-n),h=(r-n)*o,l=s.waist,c=s.crotch-1.2-Ne(h-27,0,8)*.7,u=t.lengthCm>80,d=Math.min(u?c-(l+1-t.lengthCm):(a-r)*o,c-2.4),p=40,f=90,m=(U,O)=>U.map(V=>V[O]),v=m(t.legRight,0),g=m(t.legRight,1),_=m(t.legLeft,0),x=m(t.legLeft,1),y=U=>U<r?nt(l,c,(U-n)/(r-n)):c-(U-r)/(a-r)*d,S=U=>(Xi(v,U)-Xi(g,U)+Xi(x,U)-Xi(_,U))/2*o,M=Array.from({length:f+1},(U,O)=>{let V=nt(n,a,O/f),k=y(V),[G,q,N]=s.at(Math.max(k,s.body[0][0])),H=(Xi(v,V)-Xi(_,V))*o,Y=oa(2*H,.68),K=Math.max(Y,G+.45),ht=Math.max(Y*.68,q+.45),[ct,Q,ot,at]=s.legAt(k),pt=1-Dt(c-12,c,k),St=Math.max(S(Math.max(V,r+1)),5),tt=oa(2*St,1.12),P=s.gender==="her"?5:5.8,T=i&&k<i.top+3,L=T&&tt<P+1.2,z=L?Math.min(Math.max(tt,Q+.3),nt(P-.5,9,Dt(i.top,i.top+6,k))):Math.max(tt,Q+.5,T?P+1:0),b=L?z*1.1:Math.max(tt*1.12,ot+.6),F=Math.max(nt(z+.1,ct,pt),z+.15);if(L){let B=i.at(k),E=1-Dt(i.top-1,i.top+3,k);return{y:k,v:O/f,a:K,b:ht,z:N,al:nt(z,Math.min(z,B.a-.8),E),bl:nt(b,Math.min(b,B.b-.8),E),x0:nt(F,B.x,E),lz:nt(at,B.z,E),k:1-Dt(c,c+10,k)}}return{y:k,v:O/f,a:K,b:ht,z:N,al:z,bl:b,x0:F,lz:at,k:1-Dt(c,c+10,k)}});M.forEach(U=>{U.h=al(U.a,U.b,p*2)});let w=new wt.Group,D=bi(e.back),C=M[f].y;for(let U of[1,-1])for(let O of[1,-1]){let V=O<0?D:bi(U>0?e.right:e.left),k=ol(V,t,wt.DoubleSide,{alphaToCoverage:!1,alphaTest:0});w.add(fe(f,p,(G,q,N,H)=>{let Y=M[H],[K,ht]=Y.h[N],ct=Math.PI*G,Q=[Y.x0+Math.cos(ct)*Y.al,Math.sin(ct)*Y.bl],ot=1-Y.k,at=Dt(C+22,C,Y.y)*(t.cuffRib?.3:1),pt=Math.exp(-(((Y.y-s.crotch*.55)/9)**2)),St=(Math.sin(Y.y*.5+G*4+U)*.32*at+Math.sin(Y.y*.8+G*3)*.22*pt+Math.sin(Y.y*.55-G*5)*.25*Math.exp(-(((Y.y-c)/8)**2)))*Math.sin(ct);return[[U*nt(Q[0],K,ot)+U*St*.5,Y.y,nt(Y.lz,Y.z,ot)+O*(nt(Q[1],ht,ot)+St)],[G,1-q]]},[k]))}return w.traverse(U=>{U.isMesh&&U.geometry.computeVertexNormals()}),{root:w,shape:{top:l,bottom:C,at:U=>{let O=0;for(;O<f&&M[O+1].y>U;)O++;let V=M[O];return{a:nt(V.a,V.x0+V.al,V.k),b:nt(V.b,V.bl,V.k),z:nt(V.z,V.lz,V.k)}}}}}var an=(s,t=.7,e={})=>new wt.MeshPhysicalMaterial({color:s,roughness:t,clearcoat:t<.5?.45:0,clearcoatRoughness:.35,side:wt.DoubleSide,...e}),am=(s,t,e,i)=>{if(!s.fab)return an(t.color,t.roughness);let n=bi(s.fab,!0);return n.repeat.set(e,i),an("#ffffff",t.roughness,{map:n,bumpMap:n,bumpScale:1})},W0=Ye([[0,.02],[.03,2.2],[.12,3.5],[.25,3.7],[.4,3.6],[.58,4.3],[.74,4.9],[.88,4.4],[.97,2.6],[1,.02]]),X0=Ye([[0,.02],[.03,2.1],[.12,3.2],[.25,3.3],[.4,3.3],[.58,4.2],[.72,4.5],[.86,3],[.96,1.3],[1,.02]]),j0=Ye([[0,.02],[.03,2.4],[.12,3.6],[.4,3.7],[.6,4.5],[.9,4.5],[.985,3.8],[1,.02]]),bx={sneaker:Ye([[0,4.5],[.06,7.4],[.2,8.4],[.36,8.8],[.5,7.4],[.68,5.1],[.86,4],[.96,3],[1,1.2]]),loafer:Ye([[0,4],[.05,6.3],[.2,6.6],[.36,7.6],[.5,6.6],[.68,4.5],[.86,3.4],[.96,2.4],[1,.8]]),boot:Ye([[0,5],[.05,9],[.2,11.4],[.38,10.6],[.52,7.6],[.68,5.2],[.86,4],[.96,2.9],[1,1]]),pump:Ye([[0,4],[.05,6],[.12,6],[.2,4.6],[.3,2.9],[.5,1.9],[.64,2.2],[.76,3.6],[.9,2.7],[1,.8]])};function om(s,t){let e=s.gender==="her"?.92:1,i=Math.max(12,t.shaftCm),n=s.gender==="her"?4.7:5.5,r=t.toe==="pointed"?X0:t.toe==="square"?j0:W0;return{top:i,r0:n,at:a=>{let o=(i-a)/(i-3);return{a:nt(n+.7,r(.2)[0]*e*1.02,Dt(.15,.85,o)),b:nt(n*1.2,6.6*e,Dt(.2,.9,o)),x:s.legAt(8)[0],z:s.legAt(Math.max(7,a))[3]}}}}function q0(s,t){let e=new wt.Group,i=s.gender==="her"?.92:1,n=t.form,r=t.soleCm,a=t.heelCm,o=t.toe==="pointed"?X0:t.toe==="square"?j0:W0,h=an(t.color,t.roughness),l=an(t.sole,.8),c=an(t.accent,.75),u=bx[n==="laceup"?"loafer":n],d=Au[0]-1.1,p=Au[1]+(t.toe==="pointed"?3:1.6),f=g=>nt(d,p,g)*i-1.4,m=g=>Qp(g,a)+r;if(n==="sandal"||n==="pump"){let g=Cu(s,a,ll());g.position.y=r,e.add(g)}for(let g of[1,-1]){let _=x=>g*$p(s,f(x)+1.4);if(e.add(fe(48,24,(x,y)=>{let S=x*Math.PI*2,M=o(y)[0]*i*(n==="sneaker"?1.08:1.03),w=Math.cos(S),D=Math.sin(S),C=a&&n!=="pump"&&y<.3?0:Math.max(0,m(y)-r);return[[_(y)+Math.sign(w)*Math.abs(w)**.35*M,D>0?m(y)+.15:C,f(y)],[x,y]]},[l])),n==="pump"&&a>1&&e.add(mi(16,x=>{let y=nt(2.3,a>4?.7:1.6,Dt(0,.75,x))*i;return{a:y,b:y*1.1,x:_(.09),y:nt(a+.2,0,x),z:f(.1)-x*.4}},h,20)),u){let x=n==="pump"?y=>Dt(.1,.2,y)*(1-Dt(.62,.74,y)):()=>0;if(e.add(fe(56,32,(y,S)=>{let M=y*Math.PI,w=o(S)[0]*i,D=u(S)[0]*i,C=x(S),I=Math.cos(M),U=Math.sin(M)**(n==="boot"?.7:.8),O=1-.3*Dt(.35,1,U)*(1-Dt(.45,.75,S));return[[_(S)+I*w*(C?nt(1,Math.max(.99,Math.abs(I)),C):1)*O,m(S)+U*D*(1-C*.35*U),f(S)],[y*2,S*2]]},[h])),n==="boot"){let{top:y,r0:S,at:M}=om(s,t);e.add(mi(24,w=>{let D=nt(y,3,w),C=M(D);return{...C,x:g*C.x,y:D+r+a}},h,30)),e.add(Vr(Array.from({length:16},(w,D)=>{let C=D/16*Math.PI*2;return[g*s.legAt(8)[0]+Math.cos(C)*(S+.72),y+r+a,s.legAt(y)[3]+Math.sin(C)*S*1.2]}),.28,h,48,!0))}if(n==="sneaker"||n==="laceup")for(let y=0;y<5;y++){let S=nt(.4,.64,y/4),M=u(S)[0]*i,w=o(S)[0]*i*.52;e.add(Vr([[_(S)-w,m(S)+M*.87,f(S)],[_(S),m(S)+M*1.035,f(S)+.3],[_(S)+w,m(S)+M*.87,f(S)]],.26,c,12))}if(n==="loafer"){let S=u(.6)[0]*i,M=o(.6)[0]*i;for(let w of[0,.03])e.add(Vr(Array.from({length:9},(D,C)=>{let I=nt(.32,Math.PI-.32,C/8);return[_(.6+w)+Math.cos(I)*M*1.01,m(.6+w)+Math.sin(I)**.8*u(.6+w)[0]*i*1.03,f(.6+w)]}),.34,an(Te(t.color,-.2),t.roughness),24))}}if(n==="sandal")for(let[x,y,S]of[[.8,1.5,4.4],[.58,1.3,6.3],[.2,1,7.9]])e.add(fe(24,4,(M,w)=>{let D=w*Math.PI,C=f(x)+(M-.5)*y*2;return[[_(x)+Math.cos(D)*o(x)[0]*i*1.04,m(x)+Math.sin(D)**.8*S*i*1.04,C],[M,w]]},[h]))}return{root:e,lift:r+a}}function Y0(s,t,e){let i=new wt.Group,n=t.widthCm,r=t.heightCm,a=t.depthCm,[o,h,l]=s.arm[s.arm.length-1],c=Math.min(t.handleCm,Math.max(5,h-14-r-6)),u=-c,d=am(e,t,1,1),p=an(t.handleColor,Math.min(.7,t.roughness)),f=e.front?an("#ffffff",t.roughness,{map:bi(e.front)}):d,m=(v,g)=>Math.sin(Math.PI*v)**.5*Math.sin(Math.PI*Math.min(1,g*.9+.1))**.5;for(let v of[1,-1])i.add(fe(24,24,(g,_)=>[[v*(g-.5)*n*nt(.96,1,_),u-_*r,v*(a/2)*nt(.55,1,Dt(0,.8,_))+v*m(g,_)*a*.12],[g,1-_]],[f]));for(let v of[1,-1])i.add(fe(20,8,(g,_)=>[[v*(n/2)*nt(.96,1,_),u-_*r,(g-.5)*a*nt(.55,1,Dt(0,.8,_))],[g*.4,_]],[d]));i.add(fe(8,8,(v,g)=>[[(v-.5)*n,u-r,(g-.5)*a],[v,g]],[d]),fe(6,6,(v,g)=>[[(v-.5)*n*.95,u-1.5,(g-.5)*a*.54],[v,g]],[an(Te(t.color,-.55),.9)]));for(let v of t.handles===1?[0]:[1,-1])i.add(Vr([[-n*.26,u-2.5,v*(a*.3+.3)],[-n*.25,u+c*.45,v*a*.2],[-n*.1,u+c*.95,v*.7],[n*.1,u+c*.95,v*.7],[n*.25,u+c*.45,v*a*.2],[n*.26,u-2.5,v*(a*.3+.3)]],.6,p,40));return i.position.set(o+1.2,h-7.5*s.armR,l+1.2),i.rotation.y=1.02,{root:i}}function Z0(s,t,e){let i=new wt.Group,[n,r]=s.head,a=(r-n)/20.4,o=7.75*a,h=10*a,l=.1,c=am(e,t,5,2),u=t.heightCm*a,d=r+1.1-Math.min(u,13.6*a),p=r+(t.form==="beanie"?Math.max(1.6,t.heightCm-14):1.7)-d;if(i.add(mi(36,f=>{let m=f*Math.PI/2,v=Math.sin(m)**(t.form==="beanie"?.72:.62);return{a:o*v*1.03,b:h*v*1.03,y:d+Math.cos(m)*p,z:l}},c,56)),t.form==="beanie"){let f=t.foldCm*a;if(f&&i.add(mi(12,m=>({a:o*1.03+.75*Math.sin(Math.PI*m)**.5+.2,b:h*1.03+.75*Math.sin(Math.PI*m)**.5+.2,y:d-.4+f*(1-m),z:l}),c,56)),t.rib)for(let m=0;m<44;m++){let v=m/44*Math.PI*2,g=Math.cos(v),_=Math.sin(v);i.add(Vr(Array.from({length:6},(x,y)=>{let S=y/5;return[g*(o*1.03+1),d-.2+f*S,l+_*(h*1.03+1)]}),.24,c,6))}}else{let f=t.form==="brim",m=t.brimCm*a,v=an(t.accent===t.color?t.color:t.accent,.9);if(i.add(fe(10,56,(g,_)=>{let x=f?g*Math.PI*2:nt(.2,Math.PI-.2,g),y=f?1:Math.sin((x-.2)/(Math.PI-.4)*Math.PI)**.55,S=_*m*y;return[[Math.cos(x)*(o*1.03+S*(f?1:.35)),d+.5-_*_*(f?1.2:1.7)-(f?0:Math.abs(Math.cos(x))**2*1.4*_),l+Math.sin(x)*(h*1.03+S)],[g,_]]},[f?c:v])),!f){let g=new wt.Mesh(new wt.SphereGeometry(.75,14,8),v);g.position.set(0,d+p,l),i.add(g)}}return i.traverse(f=>{f.isMesh&&(f.castShadow=f.receiveShadow=!0)}),{root:i}}function J0(s,t,e,i){let n=new wt.Group,r=am(e,t,7,1.4),a=Math.min(4.2,1.9+t.widthCm*.045),o=s.at(s.hps+3)[0],h=o+1.2+a,l=s.hps+2.6;for(let[p,f,m]of[[0,1,0],[-a*.8,1.09,1.3]])n.add(fe(64,24,(v,g)=>{let _=g*Math.PI*2,x=v*Math.PI*2,y=1+.1*Math.sin(_*5+x+m)+.07*Math.sin(_*9),S=h*f+Math.cos(x)*a*.82*y;return[[Math.cos(_)*S,l+p+Math.sin(x)*a*y-Math.sin(_)*1.7,s.at(s.hps)[2]*.6+Math.sin(_)*S*1.02],[g,v]]},[r]));let c=Math.PI*2*h*1.25,u=Math.max(18,Math.min((t.lengthCm-c)/2,s.gender==="her"?52:58)),d=Math.min(8,t.widthCm*.24);for(let[p,f,m]of[[-4.6,0,-1],[4.2,7,1]]){let v=u-f,g=(x,y)=>i(x,y)+.9,_=(x,y,S,M)=>fe(40,14,(w,D)=>{let C=nt(x,y,D),I=l-a-.5-C,U=Math.sin(w*Math.PI*3+p)*.6,O=p+m*C*.03+(w-.5)*2*S*nt(.62,1,Dt(0,14,C));return[[O,I,g(O,I)+.6+U+Math.sin(C*.25)*.2-4*(1-Dt(-2,4,C))],[C/26,w]]},[M]);if(n.add(_(-3,v,d,r)),t.fringeCm)for(let x=0;x<13;x++){let y=p+m*v*.03+(x/12-.5)*2*d*.97,S=l-a-.5-v,M=g(y,S)+.5;n.add(Vr([[y,S+.4,M],[y+.1,S-t.fringeCm*.5,M],[y-.1,S-t.fringeCm,M-.1]],.22,r,6))}}return{root:n}}var K0=1,lm=()=>new Promise(s=>setTimeout(s,0)),Iu;function Tx(){if(Iu===void 0)try{let s=document.createElement("canvas"),t=s.getContext("webgl2");Iu=!!t,t?.getExtension("WEBGL_lose_context")?.loseContext()}catch{Iu=!1}return Iu}var la=class extends Error{};function wx(s,t){let{type:e}=s.item,i=s.kind,n={color:s.item.color,pattern:s.item.pattern,texture:s.texture},r=t==="her";return i==="upper"?P0(e,n,r):i==="pants"?I0(e,n,r):i==="skirt"?L0(e,n,r):D0(e,n)}var Qn=new Map;async function Ex(s,t,e,i){let n=!s.spec,r=`${K0}:${e}:${s.spec?"":t}${s.key}`,a=Qn.get(r);if(a)return Qn.delete(r),Qn.set(r,a),a;n&&s.texture&&(s={...s,texture:await createImageBitmap(s.texture).catch(()=>null)});let o=n?wx(s,t):null,h=n?o.spec:s.spec,l=null,c=n?null:await i?.get(r).catch(()=>null);if(c&&(l=await B0(c).catch(()=>null)),!l){let u=n?o.canvas:await s.picture();l=O0(h,u,e,n?o:null),u&&!n&&F0(l).then(d=>d&&i?.put(r,d)).catch(()=>{})}for(o?.plain&&delete l.front,a={spec:h,tex:l},Qn.set(r,a);Qn.size>14;)Qn.delete(Qn.keys().next().value);return a}function Ax(s){let n=new Float32Array(2400),r=new wt.Vector3,a=s.position.y;s.updateMatrixWorld(!0),s.traverse(l=>{if(!l.isMesh)return;let c=l.geometry.attributes.position;for(let u=0;u<c.count;u++){r.fromBufferAttribute(c,u).applyMatrix4(l.matrixWorld);let d=Math.floor(r.x/2)+24/2,p=Math.floor((r.y-a)/2);d>=0&&d<24&&p>=0&&p<100&&(n[p*24+d]=Math.max(n[p*24+d],r.z))}});let o=n.map((l,c)=>{let u=c%24,d=(c-u)/24,p=0;for(let f=-2;f<=2;f++)for(let m=-1;m<=1;m++)u+m>=0&&u+m<24&&d+f>=0&&d+f<100&&(p=Math.max(p,n[(d+f)*24+u+m]));return p}),h=(l,c)=>o[Math.min(99,Math.max(0,c))*24+Math.min(23,Math.max(0,l))];return(l,c)=>{let u=l/2+12-.5,d=c/2-.5,p=Math.floor(u),f=Math.floor(d),m=u-p,v=d-f;return(h(p,f)*(1-m)+h(p+1,f)*m)*(1-v)+(h(p,f+1)*(1-m)+h(p+1,f+1)*m)*v}}async function $0(s,{gender:t,size:e=768,cache:i=null,alive:n=()=>!0,onStep:r=()=>{}}){let a=Kp(t),o=new wt.Group,h=new wt.Group,l=Object.fromEntries(s.map(x=>[x.slot,x])),c={};o.add(h);let u=0;for(let x of s){if(r(u++/s.length),await lm(),!n())throw new la;c[x.slot]=await Ex(x,t,e,i)}if(await lm(),!n())throw new la;let d=x=>(h.add(x.root),x.shape),p=null,f=null,m=null;if(c.bottom&&!l.dress){let{spec:x,tex:y}=c.bottom,S=c.shoes?.spec;p=d(x.kind==="skirt"?V0(a,x,y):H0(a,x,y,S?.form==="boot"?om(a,S):null))}let v=p&&c.bottom.spec.kind==="skirt"?p:null;c.outer&&(f=d(sm(a,c.outer.spec,c.outer.tex,{layer:1,under:p}))),await lm();let g=l.dress?c.dress:c.top;g&&(m=d(sm(a,g.spec,g.tex,{layer:0,over:f,under:v?null:p,into:v}))),h.add(R0(t,{covered:!!(c.bottom&&!l.dress),sleeve:Math.max(f?.sleeveLen||0,m?.sleeveLen||0)}));let _=0;if(c.shoes){let x=q0(a,c.shoes.spec);o.add(x.root),_=x.lift}else o.add(Cu(a,0,ll()));return h.position.y=_,c.hat&&d(Z0(a,c.hat.spec,c.hat.tex)),c.scarf&&d(J0(a,c.scarf.spec,c.scarf.tex,Ax(h))),c.bag&&d(Y0(a,c.bag.spec,c.bag.tex)),{root:o,height:a.head[1]+_+(c.hat?4:0)}}function hm(s){s.traverse(t=>{if(t.isMesh){t.geometry.dispose();for(let e of[].concat(t.material))e.map?.dispose(),e.dispose()}})}var cm=class{constructor({mobile:t=!1}={}){let e=this.canvas=document.createElement("canvas");e.className="stage-canvas",e.tabIndex=0,e.setAttribute("role","img");let i=this.r=new wt.WebGLRenderer({canvas:e,antialias:!0,alpha:!1,powerPreference:"default"});i.setPixelRatio(Math.min(t?1.75:2,devicePixelRatio)),i.shadowMap.enabled=!0,i.shadowMap.type=wt.PCFSoftShadowMap,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,i.toneMapping=wt.NeutralToneMapping,i.setClearColor("#ece6d9",1);let n=this.scene=new wt.Scene,r=new wt.PMREMGenerator(i);n.environment=r.fromScene(new Eu,.04).texture,r.dispose(),n.environmentIntensity=.55;let a=new wt.DirectionalLight("#fff4e4",1.6);a.position.set(-120,330,190),a.target.position.set(0,90,0),a.castShadow=!0,a.shadow.mapSize.setScalar(t?1024:2048),Object.assign(a.shadow.camera,{left:-75,right:75,top:115,bottom:-115,near:50,far:620}),a.shadow.bias=-6e-4,a.shadow.normalBias=.35,a.shadow.radius=5,n.add(a,a.target),this.fill=new wt.DirectionalLight("#fff8ee",1.1),this.fill.target.position.set(0,95,0),n.add(this.fill,this.fill.target);let o=new wt.DirectionalLight("#f4f3f0",.9);o.position.set(160,190,-190),n.add(o);let h=document.createElement("canvas");h.width=h.height=128;let l=h.getContext("2d"),c=l.createRadialGradient(64,64,4,64,64,62);c.addColorStop(0,"rgba(50,38,24,.42)"),c.addColorStop(.5,"rgba(50,38,24,.15)"),c.addColorStop(1,"rgba(50,38,24,0)"),l.fillStyle=c,l.fillRect(0,0,128,128);let u=new wt.Mesh(new wt.PlaneGeometry(82,62),new wt.MeshBasicMaterial({map:new wt.CanvasTexture(h),transparent:!0,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.15,n.add(u),this.cam=new wt.PerspectiveCamera(24,.7,10,2e3);let d=this.ctl=new wu(this.cam,e);Object.assign(d,{enablePan:!1,enableZoom:t,enableDamping:!0,minDistance:150,maxDistance:760,maxPolarAngle:1.62,minPolarAngle:.55}),e.style.touchAction="pan-y",d.addEventListener("start",()=>{this.goal=null}),d.addEventListener("change",()=>this.draw()),e.addEventListener("keydown",p=>{let f={ArrowLeft:-.35,ArrowRight:.35}[p.key],m={"+":.85,";":.85,"=":.85,"-":1.18}[p.key];f?(p.preventDefault(),this.turn((this.goal??this.angle())+f)):m&&(p.preventDefault(),this.zoom(m))}),e.addEventListener("webglcontextlost",p=>{p.preventDefault(),this.lost=!0,this.onLost?.()}),this.ro=new ResizeObserver(()=>this.resize()),this.token=0,this.goal=null,this.height=180,this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches,this.a=0}mount(t){this.canvas.parentNode!==t&&(t.prepend(this.canvas),this.ro.disconnect(),this.ro.observe(t)),this.resize()}dist(){let t=this.height*1.1*(this.h||600)/Math.max(200,(this.h||600)-62),e=Math.tan(12*Math.PI/180);return Math.max(t/2/e,96/2/e/Math.max(.2,this.cam.aspect))}resize(){let t=this.canvas.parentNode,e=t?.clientWidth,i=t?.clientHeight;!e||!i||this.w===e&&this.h===i||(this.w=e,this.h=i,this.r.setSize(e,i,!1),this.cam.aspect=e/i,this.cam.setViewOffset(e,i,0,30,e,i),this.put(this.angle(),this.dist()),this.draw(!0))}angle(){return Math.atan2(this.cam.position.x,this.cam.position.z)||0}put(t,e=null){let i=this.height*.5,n=e??Math.hypot(this.cam.position.x,this.cam.position.z);this.ctl.target.set(0,i,0),this.cam.position.set(Math.sin(t)*n,i+n*.06,Math.cos(t)*n),this.ctl.update()}turn(t){let e=this.angle();if(this.calm)return this.put(t),this.draw();this.a=e,this.goal=e+Math.atan2(Math.sin(t-e),Math.cos(t-e)),this.draw()}zoom(t){let e=Math.min(760,Math.max(150,this.cam.position.distanceTo(this.ctl.target)*t));this.goal=null,this.put(this.angle(),e),this.draw()}reset(){this.goal=null,this.put(0,this.dist()),this.draw()}draw(t=!1){if(t)return this.frame();this.raf||!this.canvas.isConnected||(this.raf=requestAnimationFrame(()=>{if(this.raf=0,this.goal!==null){this.a+=(this.goal-this.a)*.16,Math.abs(this.goal-this.a)<.004&&(this.a=this.goal,this.goal=null);let e=this.goal;this.put(this.a),this.goal=e,e!==null&&this.draw()}this.ctl.update(),this.frame()}))}frame(){this.lost||(this.fill.position.copy(this.cam.position),this.fill.position.y+=120,this.fill.intensity=1.1+1.5*Math.max(0,-Math.cos(this.angle())),this.r.render(this.scene,this.cam))}async show(t,e){e.background&&this.r.setClearColor(e.background,1);let i=++this.token,n=()=>i===this.token,r=await $0(t,{...e,alive:n});if(!n())throw hm(r.root),new la;this.model&&(this.scene.remove(this.model),hm(this.model)),this.model=r.root,this.scene.add(r.root);let a=this.height===r.height;this.height=r.height,a||this.put(this.angle(),this.dist()),this.r.shadowMap.needsUpdate=!0,this.frame(),this.draw()}cancel(){this.token++}snap(t,e=420,i=600,n=null){let{r,cam:a}=this,o=document.createElement("canvas");o.width=e*t.length,o.height=i;let h=o.getContext("2d"),l=r.getSize(new wt.Vector2),c=r.getPixelRatio(),u=a.position.clone(),d=a.aspect;return h.fillStyle="#ece6d9",h.fillRect(0,0,o.width,i),r.setPixelRatio(1),r.setSize(e,i,!1),a.clearViewOffset(),a.aspect=e/i,a.updateProjectionMatrix(),t.forEach((p,f)=>{let m=n?.y??this.height*.5,v=n?.d??this.dist();a.position.set(Math.sin(p)*v,m+v*.05,Math.cos(p)*v),a.lookAt(0,m,0),this.frame(),h.drawImage(this.canvas,f*e,0,e,i)}),r.setPixelRatio(c),r.setSize(l.x,l.y,!1),a.aspect=d,this.w&&a.setViewOffset(this.w,this.h,0,30,this.w,this.h),a.updateProjectionMatrix(),a.position.copy(u),this.ctl.update(),this.frame(),o.toDataURL("image/jpeg",.88)}dispose(){this.cancel(),this.ro.disconnect(),this.model&&hm(this.model),this.ctl.dispose(),this.r.dispose(),this.canvas.remove()}};function Cx(s,t){let e=document.createElement("canvas");e.width=e.height=1e3;let i=e.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,1e3,1e3),i.drawImage(t,0,0,1e3,1e3);let n=(a,o,h)=>{i.strokeStyle=i.fillStyle=o,i.lineWidth=3,i.beginPath(),a.forEach((l,c)=>i[c?"lineTo":"moveTo"](...l)),h&&i.closePath(),i.stroke(),a.forEach(l=>i.fillRect(l[0]-4,l[1]-4,8,8))},r=([a,o,h,l],c)=>n([[a,o],[a+h,o],[a+h,o+l],[a,o+l]],c,!0);s.left&&(n(s.left,"#00b050"),n(s.right,"#00b050"));for(let a of[s.sleeveLeft,s.sleeveRight,s.legLeft,s.legRight])a?.forEach(o=>n(o,"#ff8a00"));if(s.openings?.forEach(a=>n(a,"#ff0000",!0)),s.collarArea?.forEach(a=>n(a,"#c000ff",!0)),s.crotchY)for(let a of[s.waistY,s.crotchY,s.hemY])n([[0,a],[1e3,a]],"#00b050");return s.body&&r(s.body,"#00b050"),s.patch&&r(s.patch,"#0060ff"),e.toDataURL("image/jpeg",.88)}var Rx=()=>Qn.clear();return h_(Px);})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
