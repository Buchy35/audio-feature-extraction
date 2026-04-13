inlets = 1;

include("jit.fx.include.js")

slab.inputs = 2;
slab.file = "tp.slide.jxs";

var slide_down = 1.0;
declareattribute("slide_down", {default: 1.0, min: 0.0, type: "float32", setter: "setslide_down" });
function setslide_down(a) {
	slide_down = a;
	slab.param("slide_down", slide_down);
}

var slide_up = 0.0;
declareattribute("slide_up", {default: 0.0, min: 0.0, type: "float32", setter: "setslide_up" });
function setslide_up(a) {
	slide_up = a;
	slab.param("slide_up", slide_up);
}

function drawfx(inname){
	slab.activeinput = 1;
	slab.jit_gl_texture(fdbkTex.name);
	slab.activeinput = 0;
	slab.jit_gl_texture(inname);
	slab.draw();
	fdbkTex.jit_gl_texture(slab.out_name);
	outlet(0, "jit_gl_texture", slab.out_name);
}