(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.replay_btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// ReplayButton
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFF00").s().p("AgZCBIAAhtIhfiUIA9AAIA8BmIA7hmIA8AAIheCVIAABsg");
	this.shape.setTransform(58.25,0.425);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFF00").s().p("ABJCBIgXg7IhmAAIgVA7Ig3AAIBkkBIA2AAIBnEBgAgkAbIBGAAIgjhfg");
	this.shape_1.setTransform(36.475,0.425);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFF00").s().p("AhaCAIAAj/IA0AAIAADTICBAAIAAAsg");
	this.shape_2.setTransform(13.375,0.525);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFF00").s().p("AhiCBIAAkBIBUAAQAuAAAPAEQAWAGAPATQAPAUAAAeQAAAYgJAQQgIAPgOAKQgNAJgOADQgSAEgjAAIgiAAIAABhgAgugLIAdAAQAeAAAKgEQAKgEAGgJQAGgJAAgLQAAgOgIgJQgIgJgNgDQgJgBgbAAIgaAAg");
	this.shape_3.setTransform(-9.975,0.425);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFF00").s().p("AhhCBIAAkBIC/AAIAAAsIiLAAIAAA5ICAAAIAAAqIiAAAIAABGICPAAIAAAsg");
	this.shape_4.setTransform(-34.05,0.425);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFF00").s().p("AA2CBIgmg4QgTgegHgIQgIgIgIgDQgIgDgSAAIgLAAIAABsIg0AAIAAkBIBuAAQAoAAATAHQASAHAMASQALARAAAXQAAAdgRATQgRASgiAFQARAKALAMQALALASAeIAgAzgAg/gTIAnAAQAkAAAJgDQAKgDAFgIQAFgIAAgLQAAgNgHgIQgHgIgMgCQgHgBgeAAIgpAAg");
	this.shape_5.setTransform(-58.225,0.425);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#FFFF00").ss(4,1,1).p("Aw3lQMAhvAAAIAAKhMghvAAAg");
	this.shape_6.setTransform(0.025,0);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#141414").s().p("Aw3FRIAAqhMAhvAAAIAAKhg");
	this.shape_7.setTransform(0.025,0);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#999999").s().p("Aw3FRIAAqhMAhvAAAIAAKhg");
	this.shape_8.setTransform(0.025,0);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("Aw3FRIAAqhMAhvAAAIAAKhg");
	this.shape_9.setTransform(0.025,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_8},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_9},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-110,-35.6,220.1,71.30000000000001);


(lib.play_btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// PlayButton
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#141414").s().p("AhaCAIAAj/IA0AAIAADTICBAAIAAAsg");
	this.shape.setTransform(75.175,0.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#141414").s().p("AhaCAIAAj/IA0AAIAADTICBAAIAAAsg");
	this.shape_1.setTransform(53.175,0.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#141414").s().p("ABJCBIgXg7IhmAAIgVA7Ig3AAIBkkBIA2AAIBnEBgAgkAbIBGAAIgjhfg");
	this.shape_2.setTransform(28.275,0.425);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#141414").s().p("AgZCBIAAhtIhfiUIA9AAIA8BmIA8hmIA7AAIheCVIAABsg");
	this.shape_3.setTransform(-4.65,0.425);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#141414").s().p("ABJCBIgXg7IhmAAIgVA7Ig3AAIBkkBIA2AAIBnEBgAgkAbIBGAAIgjhfg");
	this.shape_4.setTransform(-26.425,0.425);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#141414").s().p("AhaCAIAAj/IA0AAIAADTICBAAIAAAsg");
	this.shape_5.setTransform(-49.525,0.525);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#141414").s().p("AhiCBIAAkBIBUAAQAuAAAPAEQAWAGAPATQAPAUAAAeQAAAYgJAQQgIAPgOAKQgNAJgOADQgSAEgjAAIgiAAIAABhgAgugLIAdAAQAeAAAKgEQAKgEAGgJQAGgJAAgLQAAgOgIgJQgIgJgNgDQgJgBgbAAIgaAAg");
	this.shape_6.setTransform(-72.875,0.425);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#000000").ss(4,1,1).p("Aw3lQMAhvAAAIAAKhMghvAAAg");
	this.shape_7.setTransform(0.025,0);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFF00").s().p("Aw3FRIAAqhMAhvAAAIAAKhg");
	this.shape_8.setTransform(0.025,0);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("Aw3FRIAAqhMAhvAAAIAAKhg");
	this.shape_9.setTransform(0.025,0);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#CCCCCC").s().p("Aw3FRIAAqhMAhvAAAIAAKhg");
	this.shape_10.setTransform(0.025,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_9},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_10},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-110,-35.6,220.1,71.30000000000001);


(lib.motion_gon = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CCFFFF").s().p("AjXF2IjYl2IDYl1IGvAAIDYF1IjYF2g");
	this.shape.setTransform(0.025,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.motion_gon, new cjs.Rectangle(-43.2,-37.4,86.5,74.9), null);


(lib.classic_ball = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#6633CC").s().p("Al+F+QieieAAjgQAAjfCeifQCfieDfAAQDgAACeCeQCfCfAADfQAADgifCeQieCfjgAAQjfAAififg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.classic_ball, new cjs.Rectangle(-54,-54,108.1,108.1), null);


// stage content:
(lib.project2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,23];
	// timeline functions:
	this.frame_0 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.play_btn.on('click', function(){
		/*
		Play a Movie Clip/Video or the current timeline.
		Plays the specified movie clip or video.
		*/
		_this.play();
		});
		
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.replay_btn.on('click', function(){
		/*
		Play a Movie Clip/Video or the current timeline.
		Plays the specified movie clip or video.
		*/
		_this.play();
		});
	}
	this.frame_23 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(23).call(this.frame_23).wait(1));

	// buttons
	this.replay_btn = new lib.replay_btn();
	this.replay_btn.name = "replay_btn";
	this.replay_btn.setTransform(780.5,667.4);
	new cjs.ButtonHelper(this.replay_btn, 0, 1, 2, false, new lib.replay_btn(), 3);

	this.play_btn = new lib.play_btn();
	this.play_btn.name = "play_btn";
	this.play_btn.setTransform(522.9,667.4);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.play_btn},{t:this.replay_btn}]}).wait(24));

	// motion_demo
	this.instance = new lib.motion_gon();
	this.instance.setTransform(945.6,460.65);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({x:958.4053,y:449.6062},0).wait(1).to({x:971.1157,y:439.569},0).wait(1).to({x:983.7306,y:430.5381},0).wait(1).to({x:996.2503,y:422.5127},0).wait(1).to({x:1008.6752,y:415.4921},0).wait(1).to({x:1021.0055,y:409.4756},0).wait(1).to({x:1033.2416,y:404.4626},0).wait(1).to({x:1045.3837,y:400.4527},0).wait(1).to({x:1057.4321,y:397.4454},0).wait(1).to({x:1069.3871,y:395.4406},0).wait(1).to({x:1081.2488,y:394.438},0).wait(1).to({x:1093.0176,y:394.4376},0).wait(1).to({x:1104.6936,y:395.4393},0).wait(1).to({x:1116.2772,y:397.4433},0).wait(1).to({x:1127.7685,y:400.4498},0).wait(1).to({x:1139.1677,y:404.4591},0).wait(1).to({x:1150.475,y:409.4717},0).wait(1).to({x:1161.6906,y:415.4879},0).wait(1).to({x:1172.8147,y:422.5085},0).wait(1).to({x:1183.8475,y:430.5341},0).wait(1).to({x:1194.789,y:439.5654},0).wait(1).to({x:1205.6396,y:449.6035},0).wait(1).to({x:1216.4,y:460.65},0).wait(1));

	// classic_demo
	this.instance_1 = new lib.classic_ball();
	this.instance_1.setTransform(556.6,444.05);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:763.25},23).wait(1));

	// shape_demo
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF6600").s().p("AoPIQIAAwfIQfAAIAAQfg");
	this.shape.setTransform(226.75,442.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF6600").s().p("An4IYQgOj8gKkGQgKkFAAkJQD9gOEGgKQEGgKEKAAIAAABQAOD9AKEHQAKEFAAEJIgDAAQj+AOkHAKQkDAKkIAAIAAgDg");
	this.shape_1.setTransform(227.475,442.325);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF6600").s().p("AnhIjQgcjxgUkEQgTkDAAkMQDwgcEGgUQEDgUENAAIAAABQAcDyAUEFQAUEDgBEMIgCAAQjyAckGAUQkCAUkJAAIgBgDg");
	this.shape_2.setTransform(228.2,441.825);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF6600").s().p("AnKIuQgqjlgekDQgdkCAAkOQDlgqEEgeQECgdEPAAIAAAAQAqDnAeEEQAdEBAAEOIgCAAQjnAqkEAeQkAAdkNAAIAAgCg");
	this.shape_3.setTransform(228.925,441.325);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF6600").s().p("AmzI5Qg4jagokCQgnj/AAkRQDag4ECgoQEAgnESAAIAAABQA4DbAnECQAoD/AAERIgDAAQjaA4kDAoQj+AnkPAAIgBgCg");
	this.shape_4.setTransform(229.65,440.825);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF6600").s().p("AmcJEQhGjPgxkAQgyj+AAkTQDPhGEAgxQD/gyEUAAIAAABQBGDPAxEBQAyD+AAETIgDAAQjPBGkBAyQj8AxkSAAIgBgCg");
	this.shape_5.setTransform(230.375,440.325);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF6600").s().p("AmFJOQhUjCg7j/Qg7j8gBkWQDEhUD+g7QD9g7EXgBIABABQBTDEA8D/QA6D8AAEWIgBABQjFBTj+A7Qj8A7kUABIgBgDg");
	this.shape_6.setTransform(231.1,439.825);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF6600").s().p("AluJZQhii3hFj9QhFj7AAkYQC4hiD8hFQD8hFEZAAIAAAAQBiC5BFD9QBFD7AAEXIgCACQi4Bhj+BFQj5BFkXAAIgBgCg");
	this.shape_7.setTransform(231.825,439.325);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF6600").s().p("AlYJkQhvishPj7QhOj5gBkcQCshvD7hQQD7hOEbAAIABAAQBvCtBPD8QBOD5ABEaIgCACQitBvj8BPQj3BOkaABIgCgCg");
	this.shape_8.setTransform(232.55,438.85);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF6600").s().p("AlAJvQh+ighZj6QhYj4gBkdQChh+D6hZQD4hZEeAAIAAABQB+ChBZD6QBYD4ABEcIgCACQihB9j7BZQj2BYkcABIgBgCg");
	this.shape_9.setTransform(233.275,438.325);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF6600").s().p("AkqJ6QiLiVhij4Qhjj2AAkhQCViLD4hjQD3hiEgAAIABAAQCLCWBjD4QBiD2AAEfIgBACQiWCLj4BiQj2BikdABIgDgBg");
	this.shape_10.setTransform(234,437.85);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FF6600").s().p("AkSKFQiaiKhsj2Qhtj2AAkhQCKiaD2htQD2hsEiAAIABAAQCZCLBtD2QBsD2AAEgIgBACQiLCZj2BtQj1BskfAAIgCgBg");
	this.shape_11.setTransform(234.725,437.325);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF6600").s().p("Aj8KPQinh9h3j2Qh2jzAAkkIAAgBQB+inD1h2QD0h3ElAAIAAAAQCoB/B2D1QB2D0ABEiIgCACQh+Coj2B2QjyB2kjABIgCgCg");
	this.shape_12.setTransform(235.475,436.85);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF6600").s().p("AjlKbQi1hziAjzQiAjyAAknIAAgBQByi1DziAQDziAEngBIAAABQC2BzCADzQCADyAAEmIgBACQhzC1j0CBQjxB/kkABIgDgBg");
	this.shape_13.setTransform(236.2,436.325);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FF6600").s().p("AjOKlQjDhniKjyQiKjwAAkpIAAgBQBnjDDxiLQDyiJEpAAIABAAQDDBoCKDxQCKDxAAEnIgBACQhoDEjxCKQjwCKknABIgDgCg");
	this.shape_14.setTransform(236.925,435.85);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FF6600").s().p("Ai2KwQjShbiUjwQiUjvAAksIAAgBQBcjRDviUQDwiUEsAAIAAAAQDSBdCUDwQCUDuAAErIgBACQhcDRjwCUQjuCTkqABIgCgBg");
	this.shape_15.setTransform(237.65,435.325);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FF6600").s().p("AigK7QjfhRiejuQiejtAAkuIAAgBQBQjfDvieQDuidEugBIABAAQDfBRCeDvQCdDsABEuIgBABQhRDgjuCeQjtCdksABIgDgBg");
	this.shape_16.setTransform(238.375,434.85);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FF6600").s().p("AiJLGQjthFiojsQinjsgBkxIAAgBQBFjtDtioQDsioExABIAAAAQDuBECnDuQCoDrAAEvIgBADQhEDtjuCoQjqCmkvACIgDgBg");
	this.shape_17.setTransform(239.1,434.35);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FF6600").s().p("AhyLQQj7g5iyjqQixjrAAkzIAAgBQA5j7DriyQDrixEzAAIABAAQD7A6CyDqQCwDrABExIAAADQg6D7jrCxQjqCxkxABIgDgBg");
	this.shape_18.setTransform(239.825,433.85);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FF6600").s().p("AhbLcQkJgvi7joQi8jpAAk2IAAgBQAukJDqi8QDoi6E2gBIABAAQEJAuC8DpQC6DpABE0IAAADQgvEJjpC7QjoC7k0ABIgDAAg");
	this.shape_19.setTransform(240.55,433.35);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FF6600").s().p("AhELmQkXgijFjoQjFjngBk4IAAgBQAjkXDnjGQDojEE4gBIABAAQEXAjDFDnQDFDoABE2IgBADQgiEXjoDGQjmDDk2ACIgEgBg");
	this.shape_20.setTransform(241.275,432.85);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FF6600").s().p("AgtLxQklgWjPjnQjPjmAAk6IAAgBQAWklDnjPQDmjPE6AAIABAAQElAWDPDnQDODlABE4IAAAEQgXEljmDPQjkDOk5ABIgEAAg");
	this.shape_21.setTransform(242,432.35);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FF6600").s().p("AgWL8QkzgMjZjkQjZjkAAk9IAAgBQALkzDljZQDkjZE9AAIABAAQEzALDZDlQDYDkABE6IAAAEQgLEzjlDZQjjDYk7ACIgEgBg");
	this.shape_22.setTransform(242.725,431.85);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FF6600").s().p("AojIkQjjjjAAlBQAAlADjjjQDjjjFAAAQFBAADjDjQDjDjAAFAQAAFBjjDjQjjDjlBAAQlAAAjjjjg");
	this.shape_23.setTransform(243.45,431.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).wait(1));

	// cards
	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#AAAAAA").s().p("AgMANIAAgZIAZAAIAAAZg");
	this.shape_24.setTransform(1159.9,558);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#AAAAAA").s().p("AASBEIAAg0QAAgQgBgDQgCgEgDgDQgEgCgGAAQgFAAgFADQgFAEgDAFQgCAGAAAMIAAAyIgaAAIAAiHIAaAAIAAAyQANgPAQAAQAJAAAIADQAGAEAEAFQAEAGACAFQABAHAAAMIAAA6g");
	this.shape_25.setTransform(1151.5,552.5);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#AAAAAA").s().p("AgEBCQgFgDgDgDQgCgEgBgHIgBgSIAAgqIgMAAIAAgVIAMAAIAAgTIAZgQIAAAjIASAAIAAAVIgSAAIAAAnIABAOQAAAAAAABQAAAAAAABQABAAAAAAQAAABABAAIAEABQAEAAAGgCIADAUQgJAEgMAAQgHAAgFgCg");
	this.shape_26.setTransform(1142.55,552.725);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#AAAAAA").s().p("AglAsQgIgJAAgNQAAgIAEgGQAEgHAHgCQAHgEANgDQASgDAHgDIAAgDQAAgHgEgDQgEgEgJAAQgHABgEADQgEACgCAHIgYgEQAEgPAKgHQAKgHATAAQAQABAJAEQAIAEAEAHQADAFAAARIAAAeIABATQACAGADAHIgaAAIgCgHIgBgEQgHAHgHADQgHAEgJAAQgPgBgJgHgAAAAGQgLACgDACQgFAEAAAGQAAAFAEAEQAEAEAGABQAGgBAHgFQAEgDACgFQABgDAAgJIAAgGIgPAEg");
	this.shape_27.setTransform(1134.125,554.35);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#AAAAAA").s().p("AgvBFIAAiHIAYAAIAAAPQAFgIAIgEQAIgFAJAAQARAAAMANQAMAOAAAYQAAAYgMANQgMAOgSAAQgGAAgHgDQgHgEgHgHIAAAxgAgPgoQgGAHgBAPQAAAQAIAHQAGAIAJAAQAIAAAGgHQAHgGgBgRQABgPgHgIQgGgHgJAAQgJAAgGAHg");
	this.shape_28.setTransform(1123.3,556.125);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#AAAAAA").s().p("AASAyIAAgyQAAgPgBgEQgBgFgFgCQgDgDgGgBQgFABgGAEQgFADgCAGQgCAHAAAPIAAAsIgaAAIAAhhIAYAAIAAAOQANgRASAAQAKAAAGAEQAIADADAFQAEAEACAHQABAGAAAMIAAA7g");
	this.shape_29.setTransform(1106.15,554.25);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#AAAAAA").s().p("AgZAtQgMgFgHgNQgGgLAAgQQAAgNAGgMQAHgMALgHQANgHANAAQAWABAOAPQAPAOAAAVQAAAWgPAPQgOAPgWAAQgMgBgNgGgAgQgVQgHAIAAANQAAAPAHAHQAGAIAKAAQAKAAAHgIQAHgHAAgPQAAgNgHgIQgHgIgKAAQgKAAgGAIg");
	this.shape_30.setTransform(1094.55,554.35);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#AAAAAA").s().p("AgMBEIAAhhIAZAAIAABhgAgMgrIAAgYIAZAAIAAAYg");
	this.shape_31.setTransform(1086.05,552.5);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#AAAAAA").s().p("AgEBCQgFgDgDgDQgDgEAAgHIgBgSIAAgqIgMAAIAAgVIAMAAIAAgTIAZgQIAAAjIASAAIAAAVIgSAAIAAAnIABAOQAAAAAAABQAAAAAAABQABAAAAAAQABABAAAAIAEABQAEAAAHgCIACAUQgJAEgLAAQgIAAgFgCg");
	this.shape_32.setTransform(1080.3,552.725);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#AAAAAA").s().p("AgZAtQgMgFgHgNQgGgLAAgQQAAgNAGgMQAHgMALgHQAMgHAOAAQAWABAOAPQAPAOAAAVQAAAWgPAPQgOAPgWAAQgMgBgNgGgAgQgVQgHAIAAANQAAAPAHAHQAGAIAKAAQAKAAAHgIQAHgHAAgPQAAgNgHgIQgHgIgKAAQgKAAgGAIg");
	this.shape_33.setTransform(1071.35,554.35);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#AAAAAA").s().p("AAuAyIAAg3QAAgPgCgEQgEgFgHgBQgGAAgFAEQgEAEgCAGQgDAHAAAMIAAAvIgYAAIAAg1QAAgOgCgEQgCgEgCgCQgEgDgFAAQgGAAgEAEQgFADgCAHQgCAFAAANIAAAwIgaAAIAAhhIAYAAIAAANQANgQARAAQAKAAAHAFQAGADAEAIQAHgIAIgDQAHgFAIAAQALABAHAEQAIAFAEAIQACAGABAOIAAA+g");
	this.shape_34.setTransform(1057,554.25);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#AAAAAA").s().p("AglAsQgIgJAAgNQAAgIAEgGQAEgHAHgCQAHgEANgDQASgDAHgDIAAgDQAAgHgEgDQgEgEgJAAQgHABgEADQgEACgCAHIgYgEQAEgPAKgHQAKgHATAAQAQABAJAEQAIAEAEAHQADAFAAARIAAAeIABATQACAGADAHIgaAAIgCgHIgBgEQgHAHgHADQgHAEgJAAQgPgBgJgHgAAAAGQgLACgDACQgFAEAAAGQAAAFAEAEQAEAEAGABQAGgBAHgFQAEgDACgFQABgDAAgJIAAgGIgPAEg");
	this.shape_35.setTransform(1038.075,554.35);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#AAAAAA").s().p("AgiA+QgKgIAAgOIAAgDIAeAEQAAAFAEACQADADAHAAQAKAAAGgEQADgCABgEQACgEAAgIIAAgOQgMAPgRAAQgTAAgMgQQgJgOAAgSQAAgZAMgNQAMgOARAAQASAAAMARIAAgOIAYAAIAABXQAAASgDAIQgDAJgFAFQgFAFgJADQgJADgNAAQgYAAgLgJgAgPgqQgFAHAAAPQAAAQAFAGQAHAHAIAAQAJAAAHgHQAGgHAAgOQABgQgHgHQgGgIgKAAQgIAAgHAIg");
	this.shape_36.setTransform(1021.45,556.25);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#AAAAAA").s().p("AATAyIAAgyQgBgPgBgEQgCgFgEgCQgDgDgGgBQgFABgFAEQgGADgCAGQgCAHAAAPIAAAsIgaAAIAAhhIAYAAIAAAOQANgRASAAQAJAAAIAEQAGADAEAFQAEAEACAHQABAGAAAMIAAA7g");
	this.shape_37.setTransform(1010.1,554.25);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#AAAAAA").s().p("AgZAtQgMgFgHgNQgGgLAAgQQAAgNAGgMQAHgMALgHQAMgHAOAAQAWABAPAPQAOAOAAAVQAAAWgOAPQgPAPgWAAQgNgBgMgGgAgQgVQgHAIAAANQAAAPAHAHQAHAIAJAAQAKAAAHgIQAHgHAAgPQAAgNgHgIQgHgIgKAAQgJAAgHAIg");
	this.shape_38.setTransform(998.5,554.35);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#AAAAAA").s().p("AgMBEIAAiHIAZAAIAACHg");
	this.shape_39.setTransform(990,552.5);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#AAAAAA").s().p("AglAsQgIgJAAgNQAAgIAEgGQAEgHAHgCQAHgEANgDQASgDAHgDIAAgDQAAgHgEgDQgEgEgJAAQgHABgEADQgEACgCAHIgYgEQAEgPAKgHQAKgHATAAQAQABAJAEQAIAEAEAHQADAFAAARIAAAeIABATQACAGADAHIgaAAIgCgHIgBgEQgHAHgHADQgHAEgJAAQgPgBgJgHgAAAAGQgLACgDACQgFAEAAAGQAAAFAEAEQAEAEAGABQAGgBAHgFQAEgDACgFQABgDAAgJIAAgGIgPAEg");
	this.shape_40.setTransform(982.125,554.35);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#AAAAAA").s().p("AgeAsQgLgJgEgOIAagDQACAHAFAEQAFAEAIAAQAKAAAGgEQADgDAAgEQAAgBAAAAQAAgBgBAAQAAgBAAAAQgBgBAAAAQgCgCgHgCQgegHgJgGQgLgHgBgOQAAgNAKgJQALgIAVgBQAUAAAJAHQAKAHAEANIgZAFQgCgHgEgCQgFgEgHAAQgKAAgEAEQgDACAAACQAAADACADQAEACAUAFQAVAEAIAHQAIAGAAANQAAANgLAKQgLAKgXAAQgTgBgMgHg");
	this.shape_41.setTransform(966,554.35);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#AAAAAA").s().p("AgjAjQgKgOAAgUQAAgXANgOQAMgPAUAAQAVABANAPQAMAOAAAdIhBAAQABAMAGAGQAGAGAIAAQAGAAAEgDQAEgEACgHIAaAEQgFAPgKAIQgLAGgQABQgZAAgMgRgAgNgYQgFAGAAALIAmAAQAAgLgGgHQgFgFgIgBQgIAAgGAHg");
	this.shape_42.setTransform(955.601,554.35);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#AAAAAA").s().p("AgLAxIgnhhIAbAAIATAxIAEARIADgJIADgIIASgxIAbAAIgnBhg");
	this.shape_43.setTransform(945.075,554.375);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#AAAAAA").s().p("AgZAtQgMgFgHgNQgGgLAAgQQAAgNAGgMQAHgMALgHQAMgHAOAAQAWABAOAPQAPAOAAAVQAAAWgPAPQgOAPgWAAQgMgBgNgGgAgQgVQgHAIAAANQAAAPAHAHQAGAIAKAAQAKAAAHgIQAHgHAAgPQAAgNgHgIQgHgIgKAAQgKAAgGAIg");
	this.shape_44.setTransform(934.1,554.35);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#AAAAAA").s().p("AAoBEIAAhqIgbBqIgZAAIgbhqIAABqIgaAAIAAiHIApAAIAYBcIAYhcIAqAAIAACHg");
	this.shape_45.setTransform(920.325,552.5);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#AAAAAA").s().p("AgMANIAAgZIAZAAIAAAZg");
	this.shape_46.setTransform(763.3,558);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#AAAAAA").s().p("AgdAsQgMgJgEgOIAagDQACAHAFAEQAFAEAIAAQAKAAAGgEQADgDAAgEQAAgBAAAAQAAgBAAAAQgBgBAAAAQAAgBgBAAQgCgCgHgCQgfgHgHgGQgNgHAAgOQABgNAJgJQALgIAVgBQAUAAAJAHQAKAHAEANIgZAFQgCgHgEgCQgEgEgIAAQgKAAgEAEQgDACAAACQAAADACADQAEACAUAFQAUAEAJAHQAIAGAAANQAAANgLAKQgMAKgWAAQgTgBgLgHg");
	this.shape_47.setTransform(755.15,554.35);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#AAAAAA").s().p("AgjAjQgKgOAAgUQAAgXANgOQAMgPAUAAQAVABANAPQAMAOAAAdIhBAAQABAMAGAGQAGAGAIAAQAGAAAEgDQAEgEACgHIAaAEQgFAPgKAIQgLAGgQABQgZAAgMgRgAgNgYQgFAGAAALIAmAAQAAgLgGgHQgFgFgIgBQgIAAgGAHg");
	this.shape_48.setTransform(744.751,554.35);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#AAAAAA").s().p("AAuAyIAAg3QAAgPgCgEQgEgFgHgBQgGAAgEAEQgGAEgCAGQgBAHAAAMIAAAvIgZAAIAAg1QgBgOgBgEQgCgEgDgCQgCgDgGAAQgFAAgFAEQgFADgCAHQgCAFAAANIAAAwIgbAAIAAhhIAZAAIAAANQANgQARAAQAKAAAHAFQAGADAEAIQAHgIAIgDQAHgFAJAAQAKABAIAEQAHAFAEAIQACAGAAAOIAAA+g");
	this.shape_49.setTransform(731.05,554.25);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#AAAAAA").s().p("AglAsQgIgJAAgNQAAgIAEgGQAEgHAHgCQAHgEANgDQASgDAHgDIAAgDQAAgHgEgDQgEgEgJAAQgHABgEADQgEACgCAHIgYgEQAEgPAKgHQAKgHATAAQAQABAJAEQAIAEAEAHQADAFAAARIAAAeIABATQACAGADAHIgaAAIgCgHIgBgEQgHAHgHADQgHAEgJAAQgPgBgJgHgAAAAGQgLACgDACQgFAEAAAGQAAAFAEAEQAEAEAGABQAGgBAHgFQAEgDACgFQABgDAAgJIAAgGIgPAEg");
	this.shape_50.setTransform(717.425,554.35);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#AAAAAA").s().p("AgfAyIAAhhIAYAAIAAAOQAGgKAEgDQAGgEAGAAQAIAAAJAGIgIAWQgHgEgGAAQgFAAgEADQgCADgCAIQgDAIAAAYIAAAeg");
	this.shape_51.setTransform(709.15,554.25);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#AAAAAA").s().p("AgSBFIAAhNIgPAAIAAgUIAPAAIAAgIQAAgMADgGQADgGAGgEQAGgEALAAQAMAAALADIgEASIgMgBQgGAAgCADQgDACABAIIAAAHIATAAIAAAUIgTAAIAABNg");
	this.shape_52.setTransform(701.95,552.375);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#AAAAAA").s().p("AgpBEIgDgVIALABQAKAAAEgFQAFgFACgIIgmhiIAcAAIAWBFIAYhFIAbAAIgjBeIgHARIgGANQgDAEgDADQgEADgGACQgGABgIAAQgHAAgHgBg");
	this.shape_53.setTransform(693.05,556.375);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#AAAAAA").s().p("AgjAjQgKgOAAgUQAAgXANgOQAMgPAUAAQAVABANAPQAMAOAAAdIhBAAQABAMAGAGQAGAGAIAAQAGAAAEgDQAEgEACgHIAaAEQgFAPgKAIQgLAGgQABQgZAAgMgRgAgNgYQgFAGAAALIAmAAQAAgLgGgHQgFgFgIgBQgIAAgGAHg");
	this.shape_54.setTransform(682.501,554.35);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#AAAAAA").s().p("AARBEIgXgtIgMANIAAAgIgbAAIAAiHIAbAAIAABHIAdghIAgAAIgiAiIAlA/g");
	this.shape_55.setTransform(672.575,552.5);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#AAAAAA").s().p("AASAyIAAgyQABgPgCgEQgBgFgFgCQgDgDgGgBQgFABgGAEQgFADgCAGQgCAHAAAPIAAAsIgaAAIAAhhIAYAAIAAAOQANgRASAAQAKAAAGAEQAIADADAFQAEAEACAHQABAGAAAMIAAA7g");
	this.shape_56.setTransform(655.7,554.25);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#AAAAAA").s().p("AgjAjQgKgOAAgUQAAgXANgOQAMgPAUAAQAVABANAPQAMAOAAAdIhBAAQABAMAGAGQAGAGAIAAQAGAAAEgDQAEgEACgHIAaAEQgFAPgKAIQgLAGgQABQgZAAgMgRgAgNgYQgFAGAAALIAmAAQAAgLgGgHQgFgFgIgBQgIAAgGAHg");
	this.shape_57.setTransform(644.501,554.35);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#AAAAAA").s().p("AgjAjQgKgOAAgUQAAgXANgOQAMgPAUAAQAVABANAPQAMAOAAAdIhBAAQABAMAGAGQAGAGAIAAQAGAAAEgDQAEgEACgHIAaAEQgFAPgKAIQgLAGgQABQgZAAgMgRgAgNgYQgFAGAAALIAmAAQAAgLgGgHQgFgFgIgBQgIAAgGAHg");
	this.shape_58.setTransform(633.951,554.35);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#AAAAAA").s().p("AARAxIgRg+IgQA+IgZAAIgfhhIAZAAIASA/IARg/IAYAAIARA/IATg/IAZAAIgfBhg");
	this.shape_59.setTransform(621.375,554.375);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#AAAAAA").s().p("AgEBCQgFgDgDgDQgDgEAAgHIgBgSIAAgqIgMAAIAAgVIAMAAIAAgTIAZgQIAAAjIASAAIAAAVIgSAAIAAAnIABAOQAAAAAAABQAAAAAAABQABAAAAAAQABABAAAAIAEABQAEAAAHgCIACAUQgJAEgLAAQgHAAgGgCg");
	this.shape_60.setTransform(610.85,552.725);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#AAAAAA").s().p("AgjAjQgKgOAAgUQAAgXANgOQAMgPAUAAQAVABANAPQAMAOAAAdIhBAAQABAMAGAGQAGAGAIAAQAGAAAEgDQAEgEACgHIAaAEQgFAPgKAIQgLAGgQABQgZAAgMgRgAgNgYQgFAGAAALIAmAAQAAgLgGgHQgFgFgIgBQgIAAgGAHg");
	this.shape_61.setTransform(602.301,554.35);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#AAAAAA").s().p("AgJBBQgIgEgGgJIAAAPIgYAAIAAiHIAaAAIAAAxQAMgOAQAAQARAAAMANQAMAOAAAWQAAAagMAOQgMANgRAAQgHAAgJgEgAgPgFQgGAGAAAOQAAAQAEAHQAHALAKAAQAKAAAFgIQAGgHABgQQgBgRgGgGQgFgIgKAAQgIAAgHAIg");
	this.shape_62.setTransform(591.55,552.6);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#AAAAAA").s().p("AgdAsQgMgJgEgOIAagDQACAHAFAEQAFAEAIAAQAKAAAGgEQADgDAAgEQAAgBAAAAQAAgBAAAAQgBgBAAAAQAAgBgBAAQgCgCgHgCQgfgHgHgGQgNgHAAgOQABgNAJgJQALgIAVgBQAUAAAJAHQAKAHAEANIgZAFQgCgHgEgCQgEgEgIAAQgKAAgEAEQgDACAAACQAAADACADQAEACAUAFQAUAEAJAHQAIAGAAANQAAANgLAKQgMAKgWAAQgTgBgLgHg");
	this.shape_63.setTransform(574.7,554.35);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#AAAAAA").s().p("AgjAjQgKgOAAgUQAAgXANgOQAMgPAUAAQAVABANAPQAMAOAAAdIhBAAQABAMAGAGQAGAGAIAAQAGAAAEgDQAEgEACgHIAaAEQgFAPgKAIQgLAGgQABQgZAAgMgRgAgNgYQgFAGAAALIAmAAQAAgLgGgHQgFgFgIgBQgIAAgGAHg");
	this.shape_64.setTransform(564.301,554.35);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#AAAAAA").s().p("AgDBCQgGgDgCgDQgDgEgCgHIAAgSIAAgqIgMAAIAAgVIAMAAIAAgTIAZgQIAAAjIASAAIAAAVIgSAAIAAAnIAAAOQABAAAAABQAAAAAAABQABAAAAAAQAAABABAAIAEABQAEAAAGgCIADAUQgJAEgMAAQgGAAgFgCg");
	this.shape_65.setTransform(556,552.725);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#AAAAAA").s().p("AglAsQgIgJAAgNQAAgIAEgGQAEgHAHgCQAHgEANgDQASgDAHgDIAAgDQAAgHgEgDQgEgEgJAAQgHABgEADQgEACgCAHIgYgEQAEgPAKgHQAKgHATAAQAQABAJAEQAIAEAEAHQADAFAAARIAAAeIABATQACAGADAHIgaAAIgCgHIgBgEQgHAHgHADQgHAEgJAAQgPgBgJgHgAAAAGQgLACgDACQgFAEAAAGQAAAFAEAEQAEAEAGABQAGgBAHgFQAEgDACgFQABgDAAgJIAAgGIgPAEg");
	this.shape_66.setTransform(547.575,554.35);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#AAAAAA").s().p("AAuAyIAAg3QABgPgDgEQgEgFgHgBQgGAAgEAEQgGAEgBAGQgCAHAAAMIAAAvIgZAAIAAg1QAAgOgCgEQgCgEgDgCQgDgDgFAAQgFAAgFAEQgFADgCAHQgCAFAAANIAAAwIgbAAIAAhhIAZAAIAAANQANgQARAAQAKAAAHAFQAGADAEAIQAHgIAIgDQAHgFAJAAQAKABAIAEQAHAFAEAIQADAGgBAOIAAA+g");
	this.shape_67.setTransform(533.75,554.25);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#AAAAAA").s().p("AgMBEIAAhhIAZAAIAABhgAgMgrIAAgYIAZAAIAAAYg");
	this.shape_68.setTransform(522.7,552.5);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#AAAAAA").s().p("AASAyIAAgyQAAgPgBgEQgBgFgFgCQgDgDgGgBQgFABgFAEQgGADgCAGQgCAHAAAPIAAAsIgaAAIAAhhIAYAAIAAAOQANgRASAAQAJAAAHAEQAHADAEAFQAEAEACAHQABAGAAAMIAAA7g");
	this.shape_69.setTransform(514.3,554.25);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#AAAAAA").s().p("AAmBEIgMgfIg1AAIgLAfIgdAAIA1iHIAcAAIA2CHgAgSAOIAkAAIgSgyg");
	this.shape_70.setTransform(501.575,552.5);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#AAAAAA").s().p("AgMANIAAgZIAZAAIAAAZg");
	this.shape_71.setTransform(242.5,558);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#AAAAAA").s().p("AgdAsQgNgJgDgOIAagDQACAHAFAEQAFAEAIAAQALAAAEgEQAEgDAAgEQAAgBAAAAQAAgBgBAAQAAgBAAAAQAAgBgBAAQgCgCgHgCQgegHgIgGQgMgHAAgOQAAgNAKgJQAKgIAVgBQATAAAKAHQAKAHADANIgYAFQgBgHgFgCQgEgEgIAAQgKAAgEAEQgDACAAACQAAADADADQADACAUAFQAUAEAJAHQAIAGAAANQAAANgMAKQgKAKgXAAQgTgBgLgHg");
	this.shape_72.setTransform(234.35,554.35);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#AAAAAA").s().p("AgjAjQgKgOAAgUQAAgXANgOQAMgPAUAAQAVABANAPQAMAOAAAdIhBAAQABAMAGAGQAGAGAIAAQAGAAAEgDQAEgEACgHIAaAEQgFAPgKAIQgLAGgQABQgZAAgMgRgAgNgYQgFAGAAALIAmAAQAAgLgGgHQgFgFgIgBQgIAAgGAHg");
	this.shape_73.setTransform(223.951,554.35);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#AAAAAA").s().p("AgvBFIAAiHIAYAAIAAAPQAFgIAIgEQAIgFAJAAQARAAAMANQAMAOAAAYQAAAYgMANQgMAOgRAAQgIAAgGgDQgGgEgIgHIAAAxgAgPgoQgHAHAAAPQABAQAGAHQAHAIAJAAQAIAAAHgHQAFgGAAgRQAAgPgFgIQgHgHgJAAQgIAAgHAHg");
	this.shape_74.setTransform(213.25,556.125);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#AAAAAA").s().p("AglAsQgIgJAAgNQAAgIAEgGQAEgHAHgCQAHgEANgDQASgDAHgDIAAgDQAAgHgEgDQgEgEgJAAQgHABgEADQgEACgCAHIgYgEQAEgPAKgHQAKgHATAAQAQABAJAEQAIAEAEAHQADAFAAARIAAAeIABATQACAGADAHIgaAAIgCgHIgBgEQgHAHgHADQgHAEgJAAQgPgBgJgHgAAAAGQgLACgDACQgFAEAAAGQAAAFAEAEQAEAEAGABQAGgBAHgFQAEgDACgFQABgDAAgJIAAgGIgPAEg");
	this.shape_75.setTransform(201.925,554.35);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#AAAAAA").s().p("AASBEIAAg0QABgQgCgDQgCgEgDgDQgEgCgGAAQgFAAgFADQgFAEgDAFQgCAGAAAMIAAAyIgaAAIAAiHIAaAAIAAAyQAMgPARAAQAKAAAGADQAIAEADAFQAEAGACAFQABAHAAAMIAAA6g");
	this.shape_76.setTransform(190.85,552.5);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#AAAAAA").s().p("AgdAsQgMgJgEgOIAagDQACAHAFAEQAFAEAIAAQAKAAAGgEQADgDAAgEQAAgBAAAAQAAgBAAAAQgBgBAAAAQgBgBAAAAQgCgCgHgCQgfgHgHgGQgMgHgBgOQABgNAJgJQALgIAVgBQAUAAAJAHQAKAHAEANIgZAFQgCgHgEgCQgFgEgHAAQgKAAgEAEQgDACAAACQAAADACADQAEACAUAFQAVAEAIAHQAIAGAAANQAAANgLAKQgMAKgWAAQgTgBgLgHg");
	this.shape_77.setTransform(179.5,554.35);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#AAAAAA").s().p("AgeAsQgLgJgEgOIAagDQACAHAFAEQAFAEAIAAQAKAAAGgEQADgDAAgEQAAgBAAAAQAAgBgBAAQAAgBAAAAQgBgBAAAAQgCgCgHgCQgegHgJgGQgLgHgBgOQAAgNAKgJQALgIAVgBQAUAAAJAHQAKAHAEANIgZAFQgCgHgEgCQgFgEgHAAQgKAAgEAEQgDACAAACQAAADACADQAEACAUAFQAVAEAIAHQAIAGAAANQAAANgLAKQgLAKgXAAQgTgBgMgHg");
	this.shape_78.setTransform(163.65,554.35);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#AAAAAA").s().p("AAuAyIAAg3QAAgPgCgEQgEgFgHgBQgGAAgEAEQgGAEgCAGQgBAHAAAMIAAAvIgZAAIAAg1QgBgOgBgEQgCgEgDgCQgCgDgGAAQgFAAgFAEQgFADgCAHQgCAFAAANIAAAwIgbAAIAAhhIAZAAIAAANQANgQARAAQAKAAAHAFQAGADAEAIQAHgIAIgDQAHgFAJAAQAKABAIAEQAHAFAEAIQACAGAAAOIAAA+g");
	this.shape_79.setTransform(150.1,554.25);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#AAAAAA").s().p("AgfAyIAAhhIAYAAIAAAOQAGgKAFgDQAEgEAHAAQAIAAAJAGIgIAWQgHgEgGAAQgFAAgEADQgCADgCAIQgDAIAAAYIAAAeg");
	this.shape_80.setTransform(138.75,554.25);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#AAAAAA").s().p("AgZAtQgMgFgGgNQgHgLAAgQQAAgNAHgMQAGgMAMgHQAMgHANAAQAWABAPAPQAOAOAAAVQAAAWgOAPQgPAPgWAAQgNgBgMgGgAgQgVQgHAIAAANQAAAPAHAHQAHAIAJAAQAKAAAHgIQAHgHAAgPQAAgNgHgIQgHgIgKAAQgJAAgHAIg");
	this.shape_81.setTransform(128.55,554.35);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#AAAAAA").s().p("AgSBFIAAhNIgOAAIAAgUIAOAAIAAgIQAAgMADgGQACgGAIgEQAFgEAMAAQAKAAALADIgDASIgMgBQgGAAgCADQgCACgBAIIAAAHIAUAAIAAAUIgUAAIAABNg");
	this.shape_82.setTransform(119.95,552.375);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#AAAAAA").s().p("AgeAsQgMgJgDgOIAagDQACAHAFAEQAFAEAIAAQAKAAAGgEQADgDAAgEQAAgBAAAAQAAgBgBAAQAAgBAAAAQgBgBAAAAQgCgCgHgCQgegHgJgGQgMgHABgOQgBgNAKgJQALgIAVgBQAUAAAJAHQAKAHADANIgYAFQgCgHgEgCQgFgEgHAAQgKAAgEAEQgDACAAACQAAADACADQAEACAUAFQAVAEAIAHQAIAGAAANQAAANgLAKQgLAKgXAAQgTgBgMgHg");
	this.shape_83.setTransform(110.9,554.35);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#AAAAAA").s().p("AATAyIAAgyQgBgPgBgEQgCgFgDgCQgEgDgGgBQgFABgFAEQgGADgCAGQgCAHAAAPIAAAsIgaAAIAAhhIAYAAIAAAOQANgRATAAQAIAAAIAEQAGADAEAFQAEAEACAHQABAGAAAMIAAA7g");
	this.shape_84.setTransform(100.1,554.25);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#AAAAAA").s().p("AglAsQgIgJAAgNQAAgIAEgGQAEgHAHgCQAHgEANgDQASgDAHgDIAAgDQAAgHgEgDQgEgEgJAAQgHABgEADQgEACgCAHIgYgEQAEgPAKgHQAKgHATAAQAQABAJAEQAIAEAEAHQADAFAAARIAAAeIABATQACAGADAHIgaAAIgCgHIgBgEQgHAHgHADQgHAEgJAAQgPgBgJgHgAAAAGQgLACgDACQgFAEAAAGQAAAFAEAEQAEAEAGABQAGgBAHgFQAEgDACgFQABgDAAgJIAAgGIgPAEg");
	this.shape_85.setTransform(89.025,554.35);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#AAAAAA").s().p("AgfAyIAAhhIAYAAIAAAOQAHgKADgDQAFgEAGAAQAJAAAJAGIgIAWQgHgEgFAAQgGAAgDADQgEADgCAIQgCAIAAAYIAAAeg");
	this.shape_86.setTransform(80.75,554.25);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#AAAAAA").s().p("AgNBEIAAhwIgoAAIAAgXIBrAAIAAAXIgoAAIAABwg");
	this.shape_87.setTransform(71.55,552.5);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#FFFFFF").s().p("AAgBVIAAhVQAAgagDgIQgDgIgGgEQgHgEgIAAQgLAAgJAGQgJAGgDAKQgEALAAAbIAABLIgsAAIAAilIApAAIAAAYQAWgcAgAAQAOAAAMAFQAMAGAHAIQAGAIACAKQADAKAAAUIAABmg");
	this.shape_88.setTransform(983.025,299.775);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#FFFFFF").s().p("Ag8A6QgRgWAAgjQAAgoAWgXQAWgYAhAAQAkAAAVAZQAVAYgBAxIhtAAQABAUAKALQAKALAOAAQALAAAHgGQAHgGADgMIAsAHQgIAYgSANQgTANgbAAQgqAAgVgdgAgWgqQgJALAAASIBBAAQgBgTgJgKQgJgKgOAAQgNAAgKAKg");
	this.shape_89.setTransform(964.1522,299.975);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#FFFFFF").s().p("Ag8A6QgRgWAAgjQAAgoAWgXQAWgYAhAAQAkAAAVAZQAVAYgBAxIhtAAQABAUAKALQAKALAOAAQALAAAHgGQAHgGADgMIAsAHQgIAYgSANQgTANgbAAQgqAAgVgdgAgWgqQgJALAAASIBBAAQgBgTgJgKQgJgKgOAAQgNAAgKAKg");
	this.shape_90.setTransform(946.3522,299.975);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#FFFFFF").s().p("AAcBTIgchpIgcBpIgqAAIg1ilIArAAIAfBsIAdhsIApAAIAcBsIAfhsIAsAAIg2Clg");
	this.shape_91.setTransform(925.225,299.95);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#FFFFFF").s().p("AgWByIAAi9IhEAAIAAgmIC1AAIAAAmIhEAAIAAC9g");
	this.shape_92.setTransform(905.35,296.8);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#FFFFFF").s().p("AAgBVIAAhVQAAgagDgIQgDgIgGgEQgHgEgIAAQgLAAgJAGQgJAGgDAKQgEALAAAbIAABLIgsAAIAAilIApAAIAAAYQAWgcAgAAQAOAAAMAFQAMAGAHAIQAGAIACAKQADAKAAAUIAABmg");
	this.shape_93.setTransform(990.675,262.025);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#FFFFFF").s().p("AgrBMQgUgKgLgUQgLgUABgcQgBgVALgVQALgUATgLQAVgLAXAAQAlAAAZAZQAYAYAAAlQAAAlgYAZQgZAZglAAQgVAAgWgLgAgcglQgMANABAYQgBAYAMAOQAMANAQAAQARAAAMgNQAMgOAAgYQAAgYgMgNQgMgNgRAAQgQAAgMANg");
	this.shape_94.setTransform(971.15,262.225);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#FFFFFF").s().p("AgVBzIAAimIArAAIAACmgAgVhJIAAgpIArAAIAAApg");
	this.shape_95.setTransform(956.9,259.05);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#FFFFFF").s().p("AgGBuQgKgEgEgGQgFgHgBgKQgCgIAAgXIAAhIIgUAAIAAgjIAUAAIAAghIArgZIAAA6IAeAAIAAAjIgeAAIAABCQAAAVABADQABADADACQADADAFAAQAGAAALgFIAEAiQgPAHgUAAQgMAAgIgEg");
	this.shape_96.setTransform(947.125,259.475);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#FFFFFF").s().p("AgqBMQgVgKgLgUQgLgUAAgcQAAgVALgVQALgUAUgLQATgLAYAAQAmAAAXAZQAYAYAAAlQAAAlgYAZQgYAZglAAQgWAAgUgLgAgcglQgMANAAAYQAAAYAMAOQAMANAQAAQARAAAMgNQALgOAAgYQAAgYgLgNQgMgNgRAAQgQAAgMANg");
	this.shape_97.setTransform(932.05,262.225);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#FFFFFF").s().p("ABEBzIAAi0IguC0IgrAAIgui0IAAC0IgrAAIAAjlIBGAAIAoCbIApibIBGAAIAADlg");
	this.shape_98.setTransform(908.875,259.05);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#FFFF00").s().p("Ag7BzQgYgVgEgiIAxgFQACASALAKQAKAKAPAAQAOAAALgMQALgMAAgUQAAgTgKgLQgKgLgPAAQgJAAgOADIAGgoQATABALgKQALgJAAgQQAAgOgIgIQgIgHgMAAQgNAAgJAJQgKAJgBARIgwgIQAGgYAJgOQAKgPASgIQASgIAVAAQAlAAAWAYQATATAAAZQAAAjgmAUQAXAFAOAQQANARAAAYQAAAjgZAZQgaAYglAAQgkAAgXgUg");
	this.shape_99.setTransform(926.3,216.625);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#FFFF00").s().p("Ag9BqQgYgeAAhMQAAhKAaghQAVgbAmAAQAmAAAWAbQAaAhAABKQAABLgaAhQgWAbgmAAQgmAAgXgdgAgQhWQgHAGgDAPQgGAUAAAtQAAAvAFARQAFASAHAFQAHAGAIAAQAJAAAIgGQAHgGAEgPQAFgTAAgvQAAgtgFgSQgFgRgGgGQgIgGgJAAQgIAAgIAGg");
	this.shape_100.setTransform(905.7,216.625);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#FFFFFF").s().p("AAgBVIAAhVQAAgagDgIQgDgIgGgEQgHgEgIAAQgLAAgJAGQgJAGgDAKQgEALAAAbIAABLIgsAAIAAilIApAAIAAAYQAWgcAgAAQAOAAAMAFQAMAGAHAIQAGAIACAKQADAKAAAUIAABmg");
	this.shape_101.setTransform(561.875,299.775);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#FFFFFF").s().p("Ag8A6QgRgWAAgjQAAgoAWgXQAWgYAhAAQAkAAAVAZQAVAYgBAxIhtAAQABAUAKALQAKALAOAAQALAAAHgGQAHgGADgMIAsAHQgIAYgSANQgTANgbAAQgqAAgVgdgAgWgqQgJALAAASIBBAAQgBgTgJgKQgJgKgOAAQgNAAgKAKg");
	this.shape_102.setTransform(543.0022,299.975);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#FFFFFF").s().p("Ag8A6QgRgWAAgjQAAgoAWgXQAWgYAhAAQAkAAAVAZQAVAYgBAxIhtAAQABAUAKALQAKALAOAAQALAAAHgGQAHgGADgMIAsAHQgIAYgSANQgTANgbAAQgqAAgVgdgAgWgqQgJALAAASIBBAAQgBgTgJgKQgJgKgOAAQgNAAgKAKg");
	this.shape_103.setTransform(525.2022,299.975);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#FFFFFF").s().p("AAcBTIgchpIgcBpIgqAAIg1ilIArAAIAfBsIAdhsIApAAIAcBsIAfhsIAsAAIg2Clg");
	this.shape_104.setTransform(504.075,299.95);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#FFFFFF").s().p("AgWByIAAi9IhEAAIAAgmIC1AAIAAAmIhEAAIAAC9g");
	this.shape_105.setTransform(484.2,296.8);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#FFFFFF").s().p("Ag4BAQgVgXAAgpQAAgoAVgXQAWgXAkAAQAeAAASANQASANAIAbIgrAIQgDgNgHgHQgIgGgMAAQgQAAgJALQgKALAAAbQAAAcAKANQAKAMAPAAQANAAAIgHQAIgHADgSIArAIQgHAdgTAPQgTAQggAAQgjAAgWgXg");
	this.shape_106.setTransform(577.875,262.225);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#FFFFFF").s().p("AgVBzIAAimIArAAIAACmgAgVhJIAAgpIArAAIAAApg");
	this.shape_107.setTransform(564.3,259.05);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#FFFFFF").s().p("AgzBJQgUgOgFgYIArgGQAEANAIAGQAJAHAOAAQARAAAIgGQAHgFAAgHQAAgFgDgDQgEgEgLgCQg1gMgOgKQgUgMAAgYQABgWAQgOQARgPAkAAQAhAAARALQAQALAHAWIgpAIQgDgKgIgFQgHgFgNAAQgRAAgIAEQgEAEAAAFQgBAFAFADQAGAFAiAIQAjAIAOALQAOALAAAVQgBAXgSAQQgUARglAAQghAAgUgOg");
	this.shape_108.setTransform(550.5,262.225);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#FFFFFF").s().p("AgyBJQgVgOgFgYIAsgGQADANAIAGQAJAHAOAAQARAAAIgGQAHgFgBgHQAAgFgCgDQgEgEgMgCQgzgMgOgKQgVgMAAgYQAAgWARgOQASgPAjAAQAiAAAQALQARALAGAWIgpAIQgDgKgHgFQgIgFgNAAQgRAAgHAEQgGAEAAAFQABAFAEADQAFAFAjAIQAjAIAOALQAOALAAAVQgBAXgSAQQgUARglAAQghAAgTgOg");
	this.shape_109.setTransform(532.7,262.225);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#FFFFFF").s().p("Ag+BJQgPgOAAgWQAAgOAHgLQAHgLAMgEQAMgGAXgFQAdgGAMgFIAAgEQAAgNgGgFQgGgFgRAAQgLAAgHAEQgGAFgEALIgogHQAGgYARgLQAQgMAhAAQAcAAAOAHQAPAHAGALQAFAKAAAdIAAAyQAAAWACALQACAKAGAMIgrAAIgFgNIgBgFQgMALgMAFQgMAGgPAAQgZAAgPgOgAAAAKQgTAEgFADQgJAHAAAJQAAAJAHAHQAHAHAKAAQALAAALgIQAIgGADgJQABgFAAgQIAAgJIgZAHg");
	this.shape_110.setTransform(515.325,262.225);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#FFFFFF").s().p("AgVBzIAAjlIArAAIAADlg");
	this.shape_111.setTransform(502,259.05);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#FFFFFF").s().p("AhFBYQgeggAAg2QAAg4AeggQAdgfAwAAQAqAAAaAYQAQAPAHAbIgtALQgFgRgMgLQgNgKgTAAQgYAAgQASQgQASAAAqQAAAqAQATQAPASAYAAQATAAANgMQANgLAGgaIAtAPQgKAlgYATQgYARglAAQgtAAgdgeg");
	this.shape_112.setTransform(485.875,259.05);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#FFFF00").s().p("AhYCFQADgbAPgYQAOgYAqgnQAigfAIgMQAKgPAAgPQAAgRgJgJQgJgKgQAAQgPAAgKAKQgJAKgBAVIgzgEQAEgqAZgTQAYgSAiAAQAnAAAXAVQAWAWAAAfQAAARgGARQgHAQgNARQgKAMgYAWQgYAVgFAIQgGAHgEAHIBjAAIAAAvg");
	this.shape_113.setTransform(504.75,216.4);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#FFFF00").s().p("Ag+BqQgXgeAAhMQAAhKAaghQAWgbAlAAQAnAAAVAbQAaAhAABKQAABLgaAhQgVAbgnAAQgmAAgYgdgAgPhWQgHAGgFAPQgFAUAAAtQAAAvAFARQAFASAHAFQAHAGAIAAQAJAAAHgGQAIgGADgPQAGgTAAgvQAAgtgFgSQgEgRgIgGQgHgGgJAAQgIAAgHAGg");
	this.shape_114.setTransform(484.55,216.625);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#FFFFFF").s().p("AAgBVIAAhVQAAgagDgIQgDgIgGgEQgHgEgIAAQgLAAgJAGQgJAGgDAKQgEALAAAbIAABLIgsAAIAAilIApAAIAAAYQAWgcAgAAQAOAAAMAFQAMAGAHAIQAGAIACAKQADAKAAAUIAABmg");
	this.shape_115.setTransform(134.475,301.575);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#FFFFFF").s().p("Ag8A6QgRgWAAgjQAAgoAWgXQAWgYAhAAQAkAAAVAZQAVAYgBAxIhtAAQABAUAKALQAKALAOAAQALAAAHgGQAHgGADgMIAsAHQgIAYgSANQgTANgbAAQgqAAgVgdgAgWgqQgJALAAASIBBAAQgBgTgJgKQgJgKgOAAQgNAAgKAKg");
	this.shape_116.setTransform(115.6022,301.775);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#FFFFFF").s().p("Ag8A6QgRgWAAgjQAAgoAWgXQAWgYAhAAQAkAAAVAZQAVAYgBAxIhtAAQABAUAKALQAKALAOAAQALAAAHgGQAHgGADgMIAsAHQgIAYgSANQgTANgbAAQgqAAgVgdgAgWgqQgJALAAASIBBAAQgBgTgJgKQgJgKgOAAQgNAAgKAKg");
	this.shape_117.setTransform(97.8022,301.775);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#FFFFFF").s().p("AAcBTIgchpIgcBpIgqAAIg1ilIArAAIAfBsIAdhsIApAAIAcBsIAfhsIAsAAIg2Clg");
	this.shape_118.setTransform(76.675,301.75);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#FFFFFF").s().p("AgWByIAAi9IhEAAIAAgmIC1AAIAAAmIhEAAIAAC9g");
	this.shape_119.setTransform(56.8,298.6);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#FFFFFF").s().p("Ag8A6QgRgWAAgjQAAgoAWgXQAWgYAhAAQAkAAAVAZQAVAYgBAxIhtAAQABAUAKALQAKALAOAAQALAAAHgGQAHgGADgMIAsAHQgIAYgSANQgTANgbAAQgqAAgVgdgAgWgqQgJALAAASIBBAAQgBgTgJgKQgJgKgOAAQgNAAgKAKg");
	this.shape_120.setTransform(134.0022,264.025);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#FFFFFF").s().p("AhQB0IAAjkIApAAIAAAZQAIgNAOgIQANgHAQAAQAdAAAUAWQAUAXAAAoQAAApgUAXQgUAXgeAAQgMAAgMgFQgKgGgNgNIAABTgAgZhEQgLAMAAAYQAAAcALANQALANAPAAQAPAAALgMQAKgLAAgcQAAgagLgNQgLgNgPAAQgPAAgKANg");
	this.shape_121.setTransform(115.95,266.975);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#FFFFFF").s().p("Ag+BJQgPgOAAgWQAAgOAHgLQAHgLAMgEQAMgGAXgFQAdgGAMgFIAAgEQAAgNgGgFQgGgFgRAAQgLAAgHAEQgGAFgEALIgogHQAGgYARgLQAQgMAhAAQAcAAAOAHQAPAHAGALQAFAKAAAdIAAAyQAAAWACALQACAKAGAMIgrAAIgFgNIgBgFQgMALgMAFQgMAGgPAAQgZAAgPgOgAAAAKQgTAEgFADQgJAHAAAJQAAAJAHAHQAHAHAKAAQALAAALgIQAIgGADgJQABgFAAgQIAAgJIgZAHg");
	this.shape_122.setTransform(96.825,264.025);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#FFFFFF").s().p("AAgBzIAAhYQgBgagCgHQgDgGgFgEQgHgEgJgBQgKABgJAEQgJAGgEAKQgEALAAAUIAABUIgrAAIAAjlIArAAIAABUQAWgYAcAAQAPAAANAFQALAGAHAJQAGAJACAKQACALABAVIAABig");
	this.shape_123.setTransform(78.2,260.85);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#FFFFFF").s().p("AhABjQgYgVgEgmIAtgEQAEAWAMALQANALAUAAQAWAAAMgKQALgKAAgMQAAgIgFgGQgFgGgMgEIgkgKQglgJgPgMQgVgUAAgaQAAgSAKgPQAKgPATgIQASgIAbAAQAqgBAWAUQAVATACAfIgvACQgDgSgJgHQgKgIgTAAQgUAAgLAIQgIAGAAAIQAAAJAHAFQAJAHAhAJQAhAHARAJQAQAJAJANQAJAPAAAWQAAATgLARQgLASgUAIQgUAJgegBQgqAAgXgTg");
	this.shape_124.setTransform(57.475,260.85);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#FFFF00").s().p("AAHCFIAAi/QgaAagmANIAAguQAUgGAXgSQAXgTAIgYIApAAIAAEJg");
	this.shape_125.setTransform(76.3,218.2);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#FFFF00").s().p("Ag9BqQgYgeAAhMQAAhKAaghQAWgbAlAAQAmAAAWAbQAaAhAABKQAABLgaAhQgWAbgmAAQgmAAgXgdgAgPhWQgHAGgFAPQgFAUAAAtQAAAvAFARQAFASAHAFQAHAGAIAAQAJAAAHgGQAHgGAFgPQAFgTAAgvQAAgtgFgSQgEgRgIgGQgHgGgJAAQgIAAgHAGg");
	this.shape_126.setTransform(57.15,218.425);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#141414").s().p("EgiRAVKIgvgJIjMgoImlhTInRheQkxg+lFhEMAAAgrZMA6OAAAMAAAArZQdZMOukAAUgKvAAAgitgGqgADrPmMAAAgrZMA6OAAAMAAAArZg");
	this.shape_127.setTransform(863.5,498.385);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#222222").s().p("EAjbAflMAAAg/IMA9KAAAIAATuMg6OAAAMAAAAragA+JflMAAAg/IMA9JAAAIAATuMg6NAAAMAAAAragEhgkAflMAAAg/IMA9KAAAIAATuMg6OAAAMAAAArag");
	this.shape_128.setTransform(641.575,396.15);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f().s("#555555").ss(2,1,1).p("EAmXAjPIi8AAMAAAhGdMA9KAAAIAAWCEgbNAjPIi8AAMAAAhGdMA9JAAAIAAWCEhdoAjPIi8AAMAAAhGdMA9KAAAIAAWC");
	this.shape_129.setTransform(641.575,419.65);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#141414").s().p("EAk5AYOMAAAgwbMA6OAAAMAAAAwbgA8rYOMAAAgwbMA6NAAAMAAAAwbgEhfGAYOMAAAgwbMA6OAAAMAAAAwbg");
	this.shape_130.setTransform(650.975,490.1);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#222222").s().p("EAjbAjPMAAAhGcMA9KAAAIAAWAMg6OAAAMAAAAwcgEgeJAjPMAAAhGcMA9JAAAIAAWAMg6NAAAMAAAAwcgEhgkAjPMAAAhGcMA9KAAAIAAWAMg6OAAAMAAAAwcg");
	this.shape_131.setTransform(641.575,419.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_128},{t:this.shape_127},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_117},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24}]}).to({state:[{t:this.shape_131},{t:this.shape_130},{t:this.shape_129},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_117},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24}]},23).wait(1));

	// layout
	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#AAAAAA").s().p("AgPAQIAAgfIAfAAIAAAfg");
	this.shape_132.setTransform(498.725,161.625);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#AAAAAA").s().p("AgkA1QgOgKgFgRIAggFQACAJAGAFQAGAFAKAAQANAAAGgFQAEgDAAgFQAAgEgCgCQgDgCgIgCQglgJgKgHQgOgIAAgSQAAgPAMgLQAMgKAaAAQAXAAAMAIQAMAIAFAPIgeAGQgCgHgFgEQgGgEgJAAQgMAAgGAEQgDACAAAEQAAAEADACQAEADAZAGQAZAGAKAIQAKAHAAAPQAAARgOAMQgOALgbAAQgXAAgOgJg");
	this.shape_133.setTransform(488.875,157.225);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#AAAAAA").s().p("AgrAqQgMgQAAgZQAAgdAQgQQAPgRAYAAQAZAAAQARQAPASgBAjIhOAAQABAOAHAIQAHAIAKAAQAIAAAFgEQAFgEACgJIAgAFQgGARgNAJQgNAJgUAAQgeAAgPgUgAgPgeQgHAIAAANIAuAAQAAgOgHgHQgHgHgJAAQgKAAgGAHg");
	this.shape_134.setTransform(476.303,157.225);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#AAAAAA").s().p("AgPBSIAAh2IAfAAIAAB2gAgPg0IAAgdIAfAAIAAAdg");
	this.shape_135.setTransform(466.875,154.975);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#AAAAAA").s().p("AgEBPQgHgDgDgEQgEgEgBgJIgBgVIAAgzIgOAAIAAgaIAOAAIAAgYIAfgSIAAAqIAVAAIAAAaIgVAAIAAAuQAAAPABACQAAABAAABQAAAAABABQAAAAAAABQABAAAAABQADABADAAQAEAAAIgDIADAYQgLAFgOAAQgIAAgGgDg");
	this.shape_136.setTransform(459.875,155.25);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#AAAAAA").s().p("AgPBSIAAh2IAfAAIAAB2gAgPg0IAAgdIAfAAIAAAdg");
	this.shape_137.setTransform(452.875,154.975);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#AAAAAA").s().p("AgPBSIAAijIAfAAIAACjg");
	this.shape_138.setTransform(446.525,154.975);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#AAAAAA").s().p("AgPBSIAAh2IAfAAIAAB2gAgPg0IAAgdIAfAAIAAAdg");
	this.shape_139.setTransform(440.175,154.975);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#AAAAAA").s().p("AgLBPQgKgGgHgJIAAARIgdAAIAAijIAfAAIAAA6QAPgQATAAQAWAAAOAQQAOAPAAAdQAAAfgOAQQgPAQgUAAQgKAAgKgEgAgSgHQgIAIAAASQAAATAGAIQAIANANAAQAKAAAIgJQAHgJAAgUQAAgTgHgJQgIgJgLAAQgLAAgHAJg");
	this.shape_140.setTransform(430.225,155.1);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#AAAAAA").s().p("AgPBSIAAh2IAfAAIAAB2gAgPg0IAAgdIAfAAIAAAdg");
	this.shape_141.setTransform(419.775,154.975);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#AAAAAA").s().p("AgkA1QgOgKgFgRIAggFQACAJAGAFQAGAFAKAAQANAAAGgFQAEgDAAgFQAAgEgCgCQgDgCgIgCQglgJgKgHQgOgIAAgSQAAgPAMgLQAMgKAaAAQAXAAAMAIQAMAIAFAPIgeAGQgCgHgFgEQgGgEgJAAQgMAAgGAEQgDACAAAEQAAAEADACQAEADAZAGQAZAGAKAIQAKAHAAAPQAAARgOAMQgOALgbAAQgXAAgOgJg");
	this.shape_142.setTransform(409.925,157.225);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#AAAAAA").s().p("AgkA1QgOgKgFgRIAggFQACAJAGAFQAGAFAKAAQANAAAGgFQAEgDAAgFQAAgEgCgCQgDgCgIgCQglgJgKgHQgOgIAAgSQAAgPAMgLQAMgKAaAAQAXAAAMAIQAMAIAFAPIgeAGQgCgHgFgEQgGgEgJAAQgMAAgGAEQgDACAAAEQAAAEADACQAEADAZAGQAZAGAKAIQAKAHAAAPQAAARgOAMQgOALgbAAQgXAAgOgJg");
	this.shape_143.setTransform(397.175,157.225);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#AAAAAA").s().p("AgeA3QgPgHgIgPQgIgOAAgUQAAgPAIgPQAIgPAOgHQAOgIARAAQAbAAARARQASASAAAaQAAAbgSASQgRARgbAAQgPAAgPgHgAgUgaQgIAJAAARQAAASAIAJQAJAKALAAQAMAAAJgKQAIgJAAgSQAAgRgIgJQgJgJgMAAQgLAAgJAJg");
	this.shape_144.setTransform(384.075,157.225);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#AAAAAA").s().p("Ag5BUIAAikIAdAAIAAASQAGgJAKgGQAKgGAKAAQAVAAAPARQAOAQAAAdQAAAdgOAQQgPARgVAAQgJAAgIgEQgIgEgJgJIAAA8gAgSgxQgIAJAAASQAAAUAIAIQAIAKAKAAQALAAAIgJQAHgIAAgUQAAgTgHgJQgIgJgLAAQgLAAgHAJg");
	this.shape_145.setTransform(370.325,159.375);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#AAAAAA").s().p("AgkA1QgOgKgFgRIAggFQACAJAGAFQAGAFAKAAQANAAAGgFQAEgDAAgFQAAgEgCgCQgDgCgIgCQglgJgKgHQgOgIAAgSQAAgPAMgLQAMgKAaAAQAXAAAMAIQAMAIAFAPIgeAGQgCgHgFgEQgGgEgJAAQgMAAgGAEQgDACAAAEQAAAEADACQAEADAZAGQAZAGAKAIQAKAHAAAPQAAARgOAMQgOALgbAAQgXAAgOgJg");
	this.shape_146.setTransform(349.975,157.225);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#AAAAAA").s().p("AgkA1QgOgKgFgRIAggFQACAJAGAFQAGAFAKAAQANAAAGgFQAEgDAAgFQAAgEgCgCQgDgCgIgCQglgJgKgHQgOgIAAgSQAAgPAMgLQAMgKAaAAQAXAAAMAIQAMAIAFAPIgeAGQgCgHgFgEQgGgEgJAAQgMAAgGAEQgDACAAAEQAAAEADACQAEADAZAGQAZAGAKAIQAKAHAAAPQAAARgOAMQgOALgbAAQgXAAgOgJg");
	this.shape_147.setTransform(337.225,157.225);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#AAAAAA").s().p("AgrAqQgMgQAAgZQAAgdAQgQQAPgRAYAAQAZAAAQARQAPASgBAjIhOAAQABAOAHAIQAHAIAKAAQAIAAAFgEQAFgEACgJIAgAFQgGARgNAJQgNAJgUAAQgeAAgPgUgAgPgeQgHAIAAANIAuAAQAAgOgHgHQgHgHgJAAQgKAAgGAHg");
	this.shape_148.setTransform(324.653,157.225);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#AAAAAA").s().p("AgPBSIAAijIAfAAIAACjg");
	this.shape_149.setTransform(315.225,154.975);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#AAAAAA").s().p("AgrBDQgOgQAAgeQAAgeAOgPQAOgQAWAAQATAAAPAQIAAg6IAfAAIAACjIgdAAIAAgRQgHAKgKAFQgKAEgJAAQgVAAgPgQgAgRgHQgIAIAAASQAAATAFAJQAIAMANAAQAKAAAIgKQAIgJAAgSQAAgVgIgIQgHgJgMAAQgKAAgHAJg");
	this.shape_150.setTransform(304.725,155.1);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#AAAAAA").s().p("AAXA9IAAg9QAAgSgCgGQgCgFgFgEQgEgDgHAAQgHAAgHAEQgGAFgCAIQgDAHAAATIAAA2IgfAAIAAh2IAdAAIAAASQAPgVAXAAQALAAAIAEQAJADAEAHQAFAFACAHQABAIAAAOIAABJg");
	this.shape_151.setTransform(290.975,157.1);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#AAAAAA").s().p("Ag+BSIAAijIB6AAIAAAbIhYAAIAAAlIBRAAIAAAbIhRAAIAAAtIBbAAIAAAbg");
	this.shape_152.setTransform(276.475,154.975);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#AAAAAA").s().p("AgQAVQAJgDAEgGQAEgFAAgJIgPAAIAAgfIAfAAIAAAWQAAANgCAIQgDAIgGAGQgGAHgKADg");
	this.shape_153.setTransform(258.875,163.45);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#AAAAAA").s().p("AgkA1QgOgKgFgRIAggFQACAJAGAFQAGAFAKAAQANAAAGgFQAEgDAAgFQAAgEgCgCQgDgCgIgCQglgJgKgHQgOgIAAgSQAAgPAMgLQAMgKAaAAQAXAAAMAIQAMAIAFAPIgeAGQgCgHgFgEQgGgEgJAAQgMAAgGAEQgDACAAAEQAAAEADACQAEADAZAGQAZAGAKAIQAKAHAAAPQAAARgOAMQgOALgbAAQgXAAgOgJg");
	this.shape_154.setTransform(249.225,157.225);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#AAAAAA").s().p("AgrAqQgMgQAAgZQAAgdAQgQQAPgRAYAAQAZAAAQARQAPASgBAjIhOAAQABAOAHAIQAHAIAKAAQAIAAAFgEQAFgEACgJIAgAFQgGARgNAJQgNAJgUAAQgeAAgPgUgAgPgeQgHAIAAANIAuAAQAAgOgHgHQgHgHgJAAQgKAAgGAHg");
	this.shape_155.setTransform(236.653,157.225);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#AAAAAA").s().p("AgjA4QgKgFgEgKQgEgJAAgSIAAhKIAfAAIAAA3QAAAYACAGQACAGAEADQAFADAHAAQAHAAAGgEQAHgFACgGQADgHAAgYIAAgzIAfAAIAAB2IgdAAIAAgSQgHAKgKAFQgKAGgMAAQgMAAgJgFg");
	this.shape_156.setTransform(223.325,157.35);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#AAAAAA").s().p("AAaBUIAAg8QgFAIgKAEQgJAFgKAAQgUAAgNgPQgQgSAAgeQAAgcAPgRQAOgQAWAAQALAAAJAFQAIAFAHALIAAgSIAdAAIAACkgAgRgxQgIAJAAAUQAAAUAIAHQAHAJAKAAQALAAAIgKQAIgJAAgTQABgSgIgJQgIgJgLAAQgKAAgIAJg");
	this.shape_157.setTransform(209.05,159.375);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#AAAAAA").s().p("AgPBSIAAh2IAfAAIAAB2gAgPg0IAAgdIAfAAIAAAdg");
	this.shape_158.setTransform(199.125,154.975);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#AAAAAA").s().p("AAXA9IAAg9QAAgSgCgGQgCgFgFgEQgEgDgHAAQgHAAgHAEQgGAFgCAIQgDAHAAATIAAA2IgfAAIAAh2IAdAAIAAASQAPgVAXAAQALAAAIAEQAJADAEAHQAFAFACAHQABAIAAAOIAABJg");
	this.shape_159.setTransform(188.925,157.1);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#AAAAAA").s().p("AAXBSIAAg/QAAgTgCgEQgCgFgEgDQgFgDgHAAQgHAAgGAEQgGAEgDAHQgDAHAAAQIAAA7IgfAAIAAijIAfAAIAAA8QAPgSAVAAQALAAAIAEQAJAEAFAHQAEAGACAIQABAHAAAPIAABGg");
	this.shape_160.setTransform(174.875,154.975);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#AAAAAA").s().p("AgoAuQgPgRAAgdQAAgcAPgRQAQgQAaAAQAVAAANAJQANAKAGATIgfAFQgCgJgFgFQgGgEgJAAQgLAAgHAIQgHAIAAATQAAAUAHAJQAIAJALAAQAJAAAFgFQAGgFACgNIAfAFQgFAWgNALQgOAKgXAAQgZAAgQgQg");
	this.shape_161.setTransform(161.625,157.225);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#AAAAAA").s().p("AgrAqQgMgQAAgZQAAgdAQgQQAPgRAYAAQAZAAAQARQAPASgBAjIhOAAQABAOAHAIQAHAIAKAAQAIAAAFgEQAFgEACgJIAgAFQgGARgNAJQgNAJgUAAQgeAAgPgUgAgPgeQgHAIAAANIAuAAQAAgOgHgHQgHgHgJAAQgKAAgGAHg");
	this.shape_162.setTransform(148.603,157.225);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#AAAAAA").s().p("AgEBPQgHgDgDgEQgEgEgBgJIgBgVIAAgzIgOAAIAAgaIAOAAIAAgYIAfgSIAAAqIAVAAIAAAaIgVAAIAAAuQAAAPABACQAAABAAABQAAAAABABQAAAAAAABQABAAAAABQADABADAAQAEAAAIgDIADAYQgLAFgOAAQgIAAgGgDg");
	this.shape_163.setTransform(138.525,155.25);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#AAAAAA").s().p("AgrAqQgMgQAAgZQAAgdAQgQQAPgRAYAAQAZAAAQARQAPASgBAjIhOAAQABAOAHAIQAHAIAKAAQAIAAAFgEQAFgEACgJIAgAFQgGARgNAJQgNAJgUAAQgeAAgPgUgAgPgeQgHAIAAANIAuAAQAAgOgHgHQgHgHgJAAQgKAAgGAHg");
	this.shape_164.setTransform(121.853,157.225);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#AAAAAA").s().p("AgrAqQgMgQAAgZQAAgdAQgQQAPgRAYAAQAZAAAQARQAPASgBAjIhOAAQABAOAHAIQAHAIAKAAQAIAAAFgEQAFgEACgJIAgAFQgGARgNAJQgNAJgUAAQgeAAgPgUgAgPgeQgHAIAAANIAuAAQAAgOgHgHQgHgHgJAAQgKAAgGAHg");
	this.shape_165.setTransform(109.103,157.225);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#AAAAAA").s().p("AgmA9IAAh2IAeAAIAAAQQAHgLAFgEQAGgEAIAAQALAAAKAGIgKAbQgIgEgHgBQgHAAgEAEQgEAEgCAJQgDAJAAAeIAAAlg");
	this.shape_166.setTransform(99.225,157.1);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#AAAAAA").s().p("AAXBSIAAg/QAAgTgCgEQgCgFgEgDQgFgDgHAAQgHAAgGAEQgGAEgDAHQgDAHAAAQIAAA7IgfAAIAAijIAfAAIAAA8QAPgSAVAAQALAAAIAEQAJAEAFAHQAEAGACAIQABAHAAAPIAABGg");
	this.shape_167.setTransform(86.875,154.975);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#AAAAAA").s().p("AgPBSIAAiIIgyAAIAAgbICDAAIAAAbIgyAAIAACIg");
	this.shape_168.setTransform(72.8,154.975);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#FFFFFF").s().p("AgvAwIAAhfIBfAAIAABfg");
	this.shape_169.setTransform(889.375,118.75);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#FFFFFF").s().p("Ah0DiQg6ghgeg9Qgdg9AAhHQAAhPAhg9QAgg9BAggQAwgZBHAAQBdAAA1AnQA0AnAPBFIhlATQgKglgdgVQgegWgrABQhCgBgnAqQgnArAABSQAABYAoAtQAnAsBAAAQAfABAggMQAggOAXgRIAAhAIh0AAIAAhTIDaAAIAADGQgfAfg9AYQg8AXg+AAQhOAAg6ghg");
	this.shape_170.setTransform(851.875,98.5);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#FFFFFF").s().p("ABhD7IjJlHIAAFHIheAAIAAn1IBjAAIDMFOIAAlOIBeAAIAAH1g");
	this.shape_171.setTransform(799.625,98.5);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#FFFFFF").s().p("AgyD7IAAn1IBlAAIAAH1g");
	this.shape_172.setTransform(764.95,98.5);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#FFFFFF").s().p("ABhD7IjJlHIAAFHIheAAIAAn1IBjAAIDMFOIAAlOIBeAAIAAH1g");
	this.shape_173.setTransform(729.625,98.5);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#FFFFFF").s().p("Ai+D7IAAn1IFzAAIAABVIkOAAIAABwID7AAIAABSIj7AAIAACJIEXAAIAABVg");
	this.shape_174.setTransform(682,98.5);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#FFFFFF").s().p("Ai+D7IAAn1IFzAAIAABVIkOAAIAABwID7AAIAABSIj7AAIAACJIEYAAIAABVg");
	this.shape_175.setTransform(635.3,98.5);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#FFFFFF").s().p("ABkD7Ihkl2IhjF2IhtAAIh4n1IBoAAIBLFXIBclXIB3AAIBYFdIBNldIBmAAIh6H1g");
	this.shape_176.setTransform(578.225,98.5);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#FFFFFF").s().p("AgxD7IAAmgIiVAAIAAhVIGNAAIAABVIiUAAIAAGgg");
	this.shape_177.setTransform(523.8,98.5);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#FFFFFF").s().p("AirD7IAAn1IFXAAIAABVIjxAAIAAB3IDQAAIAABTIjQAAIAADWg");
	this.shape_178.setTransform(462.575,98.5);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#FFFFFF").s().p("AiwC/QhChEAAh4QAAhMAXg0QARgmAegeQAdgeAjgQQAvgTA9AAQBuAABDBFQBCBFAAB4QAAB6hCBEQhCBFhvAAQhuAAhChEgAhjiAQgnAqAABWQAABUAnAtQAoArA7AAQA9AAAmgrQAngrAAhWQABhXgmgrQgmgqg/ABQg+gBglAsg");
	this.shape_179.setTransform(413.15,98.5);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#FFFFFF").s().p("AgxD7IAAmgIiVAAIAAhVIGNAAIAABVIiUAAIAAGgg");
	this.shape_180.setTransform(345.05,98.5);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#FFFFFF").s().p("ABoD7IhJhtQgmg7gOgPQgPgQgQgFQgQgGgjABIgUAAIAADRIhlAAIAAn1IDUAAQBQAAAkAOQAlAOAVAiQAWAjAAAsQAAA4ghAlQghAkhCAJQAhAUAVAXQAWAXAkA6IA9BigAh7glIBLAAQBHAAASgHQATgGAKgPQAKgPAAgXQAAgZgNgPQgOgQgZgEQgMgCg8AAIhPAAg");
	this.shape_181.setTransform(300.775,98.5);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#FFFFFF").s().p("ACND7IgrhzIjIAAIgpBzIhrAAIDCn1IBqAAIDKH1gAhGA1ICHAAIhEi6g");
	this.shape_182.setTransform(247.7,98.5);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#FFFFFF").s().p("Ai+D7IAAn1IFzAAIAABVIkNAAIAABwID6AAIAABSIj6AAIAACJIEXAAIAABVg");
	this.shape_183.setTransform(183.15,98.5);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#FFFFFF").s().p("ABjD7IAAjcIjFAAIAADcIhlAAIAAn1IBlAAIAADGIDFAAIAAjGIBlAAIAAH1g");
	this.shape_184.setTransform(133.625,98.5);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#FFFFFF").s().p("AgyD7IAAmgIiUAAIAAhVIGNAAIAABVIiUAAIAAGgg");
	this.shape_185.setTransform(87.15,98.5);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#FFFF00").s().p("AAEBIIAAhnQgOAOgUAHIAAgZQAKgDANgKQAMgKAEgNIAWAAIAACPg");
	this.shape_186.setTransform(251.125,38.075);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#FFFF00").s().p("AghA5QgMgQAAgpQgBgoAOgSQAMgOAUAAQAUAAANAOQAOASgBAoQABAogOASQgNAPgUAAQgUAAgNgQgAgIguQgEADgCAIQgDALAAAYQAAAZACAKQADAJAEADQAEADAEAAQAFAAAEgDQAEgDACgIQACgLABgZQgBgYgCgKQgCgJgEgDQgEgEgFAAQgEAAgEAEg");
	this.shape_187.setTransform(240.8,38.2);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#FFFF00").s().p("AgbBKIAiiTIAVAAIgjCTg");
	this.shape_188.setTransform(226.975,38.1);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#FFFF00").s().p("AglAkQgKgOAAgVQAAgZANgPQAOgOAUAAQAWAAAOAPQANAPgBAfIhDAAQAAAMAGAHQAHAHAIAAQAHAAAEgEQAEgDADgIIAbAEQgFAPgMAIQgLAIgRAAQgaAAgNgSgAgNgaQgGAHAAALIAoAAQAAgMgGgGQgGgGgIAAQgIAAgGAGg");
	this.shape_189.setTransform(213.0284,40.075);

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#FFFF00").s().p("AglA6QgNgOAAgaQAAgZANgOQAMgOATAAQARAAAMAPIAAg0IAcAAIAACOIgaAAIAAgPQgGAJgJAEQgIAFgIAAQgSAAgNgPgAgPgGQgHAHAAAPQAAARAFAHQAHALALAAQAJAAAHgIQAGgIAAgQQAAgSgGgHQgHgIgKAAQgIAAgHAIg");
	this.shape_190.setTransform(201.225,38.225);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#FFFF00").s().p("AgNBIIAAhnIAbAAIAABngAgNgtIAAgZIAbAAIAAAZg");
	this.shape_191.setTransform(192.625,38.1);

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#FFFF00").s().p("AgfAxQgIgGgDgIQgEgIAAgOIAAhBIAbAAIAAAwQAAAUACAGQABAEAEADQAEADAGAAQAHAAAFgEQAFgEADgGQACgFAAgWIAAgrIAbAAIAABnIgaAAIAAgQQgFAIgJAFQgJAFgKAAQgKAAgJgEg");
	this.shape_192.setTransform(183.7,40.2);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#FFFF00").s().p("AghBAQgQgJgIgSQgJgRAAgUQAAgWAKgSQAJgQASgKQANgHAUAAQAbAAAPALQAPALAEAUIgdAGQgCgLgJgGQgIgHgNAAQgSAAgLANQgLAMAAAYQAAAYALANQAMAMARAAQAJAAAJgDQAJgEAHgFIAAgSIghAAIAAgYIA+AAIAAA5QgJAJgRAGQgSAHgRAAQgVAAgSgKg");
	this.shape_193.setTransform(169.7,38.1);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#FFFF00").s().p("AAUA1IAAg1QAAgQgCgFQgCgEgDgEQgEgCgGAAQgGAAgGAEQgFAEgCAGQgDAGAAARIAAAvIgbAAIAAhmIAZAAIAAAOQAOgRAUAAQAJAAAHAEQAIACAEAGQADAEACAHQABAGAAAMIAABAg");
	this.shape_194.setTransform(150.425,39.95);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#FFFF00").s().p("AgaAwQgNgHgHgMQgHgNABgRQgBgNAHgNQAHgNANgHQALgGAPAAQAYAAAPAPQAPAPAAAXQAAAXgPAQQgQAPgXAAQgNAAgNgGgAgRgXQgHAIAAAPQAAAPAHAJQAIAIAJAAQALAAAHgIQAIgJgBgPQABgPgIgIQgHgIgLAAQgJAAgIAIg");
	this.shape_195.setTransform(138.25,40.075);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#FFFF00").s().p("AgNBIIAAhnIAbAAIAABngAgNgtIAAgZIAbAAIAAAZg");
	this.shape_196.setTransform(129.375,38.1);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#FFFF00").s().p("AgEBFQgGgCgCgEQgDgFgBgHQgBgEAAgPIAAgsIgMAAIAAgVIAMAAIAAgWIAagPIAAAlIATAAIAAAVIgTAAIAAApQAAANABACQAAAAABABQAAAAAAABQAAAAABAAQAAABAAAAQACABAEABQADgBAHgCIACAVQgJAFgMAAQgHAAgGgDg");
	this.shape_197.setTransform(123.25,38.35);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f("#FFFF00").s().p("AgmAtQgKgIAAgOQAAgIAFgHQAEgHAHgDQAIgDAOgDQASgEAIgDIAAgDQAAgIgEgDQgEgDgKAAQgHAAgEADQgEACgDAIIgZgFQAEgPALgHQAKgHAUAAQARAAAJAEQAJAEAEAHQAEAHAAASIgBAfQAAANACAHQABAGAEAIIgbAAIgDgIIgBgEQgHAHgIAEQgHADgJAAQgQAAgJgJgAAAAGQgLADgEACQgFAEAAAGQAAAFAEAFQAEAEAHAAQAGAAAHgFQAFgEACgFIABgOIAAgFIgQAEg");
	this.shape_198.setTransform(114.375,40.075);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#FFFF00").s().p("AAxA1IAAg6QAAgPgDgFQgEgGgIAAQgGAAgFADQgFAEgCAHQgCAGAAAOIAAAyIgbAAIAAg4QAAgPgBgEQgCgFgDgCQgDgCgFAAQgGAAgGADQgFAEgCAGQgCAGAAAPIAAAyIgbAAIAAhmIAZAAIAAANQANgQATAAQAKAAAHAEQAHAEAEAIQAHgIAIgEQAIgEAJAAQAMAAAHAEQAIAFAEAJQADAHAAAPIAABBg");
	this.shape_199.setTransform(99.875,39.95);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#FFFF00").s().p("AgNBIIAAhnIAbAAIAABngAgNgtIAAgZIAbAAIAAAZg");
	this.shape_200.setTransform(88.275,38.1);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#FFFF00").s().p("AAUA1IAAg1QAAgQgCgFQgCgEgDgEQgEgCgGAAQgGAAgGAEQgFAEgCAGQgDAGAAARIAAAvIgbAAIAAhmIAZAAIAAAOQAOgRAUAAQAJAAAHAEQAIACAEAGQADAEACAHQABAGAAAMIAABAg");
	this.shape_201.setTransform(79.375,39.95);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#FFFF00").s().p("AAoBIIgMghIg4AAIgMAhIgfAAIA4iOIAeAAIA5COgAgTAPIAmAAIgTg0g");
	this.shape_202.setTransform(65.975,38.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_202},{t:this.shape_201},{t:this.shape_200},{t:this.shape_199},{t:this.shape_198},{t:this.shape_197},{t:this.shape_196},{t:this.shape_195},{t:this.shape_194},{t:this.shape_193},{t:this.shape_192},{t:this.shape_191},{t:this.shape_190},{t:this.shape_189},{t:this.shape_188},{t:this.shape_187},{t:this.shape_186},{t:this.shape_185},{t:this.shape_184},{t:this.shape_183},{t:this.shape_182},{t:this.shape_181},{t:this.shape_180},{t:this.shape_179},{t:this.shape_178},{t:this.shape_177},{t:this.shape_176},{t:this.shape_175},{t:this.shape_174},{t:this.shape_173},{t:this.shape_172},{t:this.shape_171},{t:this.shape_170},{t:this.shape_169},{t:this.shape_168},{t:this.shape_167},{t:this.shape_166},{t:this.shape_165},{t:this.shape_164},{t:this.shape_163},{t:this.shape_162},{t:this.shape_161},{t:this.shape_160},{t:this.shape_159},{t:this.shape_158},{t:this.shape_157},{t:this.shape_156},{t:this.shape_155},{t:this.shape_154},{t:this.shape_153},{t:this.shape_152},{t:this.shape_151},{t:this.shape_150},{t:this.shape_149},{t:this.shape_148},{t:this.shape_147},{t:this.shape_146},{t:this.shape_145},{t:this.shape_144},{t:this.shape_143},{t:this.shape_142},{t:this.shape_141},{t:this.shape_140},{t:this.shape_139},{t:this.shape_138},{t:this.shape_137},{t:this.shape_136},{t:this.shape_135},{t:this.shape_134},{t:this.shape_133},{t:this.shape_132}]}).to({state:[{t:this.shape_202},{t:this.shape_201},{t:this.shape_200},{t:this.shape_199},{t:this.shape_198},{t:this.shape_197},{t:this.shape_196},{t:this.shape_195},{t:this.shape_194},{t:this.shape_193},{t:this.shape_192},{t:this.shape_191},{t:this.shape_190},{t:this.shape_189},{t:this.shape_188},{t:this.shape_187},{t:this.shape_186},{t:this.shape_185},{t:this.shape_184},{t:this.shape_183},{t:this.shape_182},{t:this.shape_181},{t:this.shape_180},{t:this.shape_179},{t:this.shape_178},{t:this.shape_177},{t:this.shape_176},{t:this.shape_175},{t:this.shape_174},{t:this.shape_173},{t:this.shape_172},{t:this.shape_171},{t:this.shape_170},{t:this.shape_169},{t:this.shape_168},{t:this.shape_167},{t:this.shape_166},{t:this.shape_165},{t:this.shape_164},{t:this.shape_163},{t:this.shape_162},{t:this.shape_161},{t:this.shape_160},{t:this.shape_159},{t:this.shape_158},{t:this.shape_157},{t:this.shape_156},{t:this.shape_155},{t:this.shape_154},{t:this.shape_153},{t:this.shape_152},{t:this.shape_151},{t:this.shape_150},{t:this.shape_149},{t:this.shape_148},{t:this.shape_147},{t:this.shape_146},{t:this.shape_145},{t:this.shape_144},{t:this.shape_143},{t:this.shape_142},{t:this.shape_141},{t:this.shape_140},{t:this.shape_139},{t:this.shape_138},{t:this.shape_137},{t:this.shape_136},{t:this.shape_135},{t:this.shape_134},{t:this.shape_133},{t:this.shape_132}]},23).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(595.8,385.2,715.4000000000001,317.90000000000003);
// library properties:
lib.properties = {
	id: '1C905A8BB576904CA657EE7DE28EACF7',
	width: 1280,
	height: 720,
	fps: 24,
	color: "#141414",
	opacity: 1.00,
	manifest: [],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['1C905A8BB576904CA657EE7DE28EACF7'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;