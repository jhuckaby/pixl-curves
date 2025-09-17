<a name="Curve"></a>

## Curve
Apply curves and related image filters to HTML5 Canvas pixels.

**Kind**: global class  

* [Curve](#Curve)
    * [new Curve(canvas)](#new_Curve_new)
    * [.reset()](#Curve+reset) ⇒ <code>this</code>
    * [.apply(opts)](#Curve+apply) ⇒ <code>this</code>
    * [.render()](#Curve+render) ⇒ <code>this</code>
    * [.posterize(opts)](#Curve+posterize) ⇒ <code>this</code>
    * [.solarize(opts)](#Curve+solarize) ⇒ <code>this</code>
    * [.invert(opts)](#Curve+invert) ⇒ <code>this</code>
    * [.temperature(opts)](#Curve+temperature) ⇒ <code>this</code>
    * [.gamma(opts)](#Curve+gamma) ⇒ <code>this</code>
    * [.sepia(opts)](#Curve+sepia) ⇒ <code>this</code>
    * [.normalize(opts)](#Curve+normalize) ⇒ <code>this</code>
    * [.threshold(opts)](#Curve+threshold) ⇒ <code>this</code>
    * [.lighting(opts)](#Curve+lighting) ⇒ <code>this</code>
    * [.midtones(opts)](#Curve+midtones) ⇒ <code>this</code>
    * [.exposure(opts)](#Curve+exposure) ⇒ <code>this</code>
    * [.brightness(opts)](#Curve+brightness) ⇒ <code>this</code>
    * [.contrast(opts)](#Curve+contrast) ⇒ <code>this</code>
    * [.desaturate()](#Curve+desaturate) ⇒ <code>this</code>
    * [.histogram()](#Curve+histogram) ⇒ <code>Object</code>
    * [.generateCurve(points, [algo])](#Curve+generateCurve) ⇒ <code>Array.&lt;number&gt;</code>

<a name="new_Curve_new"></a>

### new Curve(canvas)
Construct a Curve class instance.


| Param | Type | Description |
| --- | --- | --- |
| canvas | <code>Object</code> | A pre-created HTML5 Canvas object. |

<a name="Curve+reset"></a>

### curve.reset() ⇒ <code>this</code>
Reset current curve to flat ramp.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  
<a name="Curve+apply"></a>

### curve.apply(opts) ⇒ <code>this</code>
Build points into curve, and apply on top of current curve.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Description |
| --- | --- | --- |
| opts | <code>Object</code> | Options for apply. |
| [opts.rgb] | <code>Array.&lt;number&gt;</code> | RGB curve array (specify all three channels as one). |
| [opts.red] | <code>Array.&lt;number&gt;</code> | Red channel specific curve array. |
| [opts.green] | <code>Array.&lt;number&gt;</code> | Green channel specific curve array. |
| [opts.blue] | <code>Array.&lt;number&gt;</code> | Blue channel specific curve array. |
| [opts.alpha] | <code>Array.&lt;number&gt;</code> | Alpha channel specific curve array. |
| [opts.algo] | <code>string</code> | Override interpolation scheme, e.g. 'linear'. |

<a name="Curve+render"></a>

### curve.render() ⇒ <code>this</code>
Render current curve to canvas pixels.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  
<a name="Curve+posterize"></a>

### curve.posterize(opts) ⇒ <code>this</code>
Add posterize effect using stair-step curve with N levels.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| opts | <code>Object</code> \| <code>number</code> |  | Options for filter or posterize levels. |
| [opts.levels] | <code>number</code> | <code>4</code> | Number of posterize levels. |
| [opts.channels] | <code>string</code> | <code>&quot;rgb&quot;</code> | Which channels to apply filter to. |

<a name="Curve+solarize"></a>

### curve.solarize(opts) ⇒ <code>this</code>
Apply solarize effect using 'v' curve.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| opts | <code>Object</code> |  | Options for filter. |
| opts.amount | <code>number</code> |  | Solarize adjustment value. |
| [opts.channels] | <code>string</code> | <code>&quot;rgb&quot;</code> | Which channels to apply filter to. |

<a name="Curve+invert"></a>

### curve.invert(opts) ⇒ <code>this</code>
Invert channels using curve.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| opts | <code>Object</code> |  | Options for filter. |
| opts.amount | <code>number</code> |  | Invert adjustment value. |
| [opts.channels] | <code>string</code> | <code>&quot;rgb&quot;</code> | Which channels to apply filter to. |

<a name="Curve+temperature"></a>

### curve.temperature(opts) ⇒ <code>this</code>
Apply color temperature adjustment using curve.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Description |
| --- | --- | --- |
| opts | <code>Object</code> \| <code>number</code> | Options for filter or temperature adjustment. |
| opts.amount | <code>number</code> | Temperature adjustment value. |

<a name="Curve+gamma"></a>

### curve.gamma(opts) ⇒ <code>this</code>
Apply gamma adjustment using curve.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| opts | <code>Object</code> \| <code>number</code> |  | Options for filter or gamma amount. |
| opts.amount | <code>number</code> |  | Gamma adjustment value. |
| [opts.channels] | <code>string</code> | <code>&quot;rgb&quot;</code> | Which channels to apply filter to. |

<a name="Curve+sepia"></a>

### curve.sepia(opts) ⇒ <code>this</code>
Generate sepia tone using curves (image should be pre-desaturated).

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Description |
| --- | --- | --- |
| opts | <code>Object</code> \| <code>number</code> | Options for filter or sepia amount. |
| opts.amount | <code>number</code> | Sepia adjustment value. |

<a name="Curve+normalize"></a>

### curve.normalize(opts) ⇒ <code>this</code>
Normalize (stretch) contrast to expand full range.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| opts | <code>Object</code> |  | Options for filter. |
| opts.amount | <code>number</code> |  | Normalize adjustment value. |
| [opts.channels] | <code>string</code> | <code>&quot;rgb&quot;</code> | Which channels to apply filter to. |

<a name="Curve+threshold"></a>

### curve.threshold(opts) ⇒ <code>this</code>
Apply threshold effect using sheer cliff curve at specified level.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| opts | <code>Object</code> \| <code>number</code> |  | Options for filter or threshold level. |
| [opts.level] | <code>number</code> | <code>128</code> | The desired threshold level. |
| [opts.channels] | <code>string</code> | <code>&quot;rgb&quot;</code> | Which channels to apply filter to. |

<a name="Curve+lighting"></a>

### curve.lighting(opts) ⇒ <code>this</code>
Apply lighting functions (shadows, highlights).

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| opts | <code>Object</code> |  | Options for filter. |
| [opts.shadows] | <code>number</code> | <code>0</code> | Enhance shadow detail. |
| [opts.highlights] | <code>number</code> | <code>0</code> | Enhance highlight detail. |
| [opts.channels] | <code>string</code> | <code>&quot;rgb&quot;</code> | Which channels to apply filter to. |

<a name="Curve+midtones"></a>

### curve.midtones(opts) ⇒ <code>this</code>
Apply midtone lighting adjustment.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| opts | <code>Object</code> \| <code>number</code> |  | Options for filter or adjustment value. |
| [opts.amount] | <code>number</code> | <code>0</code> | Increase or decrease midtone brightness. |
| [opts.channels] | <code>string</code> | <code>&quot;rgb&quot;</code> | Which channels to apply filter to. |

<a name="Curve+exposure"></a>

### curve.exposure(opts) ⇒ <code>this</code>
Apply exposure adjustment (simulating camera exposure).

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| opts | <code>Object</code> \| <code>number</code> |  | Options for filter or exposure amount. |
| [opts.amount] | <code>number</code> | <code>0</code> | Increase or decrease camera exposure. |
| [opts.channels] | <code>string</code> | <code>&quot;rgb&quot;</code> | Which channels to apply filter to. |

<a name="Curve+brightness"></a>

### curve.brightness(opts) ⇒ <code>this</code>
Apply brightness adjustment across image.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| opts | <code>Object</code> \| <code>number</code> |  | Options for filter or brightness amount. |
| [opts.amount] | <code>number</code> | <code>0</code> | Increase or decrease image brightness. |
| [opts.channels] | <code>string</code> | <code>&quot;rgb&quot;</code> | Which channels to apply filter to. |

<a name="Curve+contrast"></a>

### curve.contrast(opts) ⇒ <code>this</code>
Apply contrast adjustment across image.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| opts | <code>Object</code> \| <code>number</code> |  | Options for filter or contrast amount. |
| [opts.amount] | <code>number</code> | <code>0</code> | Increase or decrease image contrast. |
| [opts.channels] | <code>string</code> | <code>&quot;rgb&quot;</code> | Which channels to apply filter to. |

<a name="Curve+desaturate"></a>

### curve.desaturate() ⇒ <code>this</code>
Desaturate entire canvas image (convert to grayscale).

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>this</code> - - The curve instance, for chaining calls.  
<a name="Curve+histogram"></a>

### curve.histogram() ⇒ <code>Object</code>
Generate image histogram

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>Object</code> - - The hisogram data.  
<a name="Curve+generateCurve"></a>

### curve.generateCurve(points, [algo]) ⇒ <code>Array.&lt;number&gt;</code>
Generate curve array given set of points.

**Kind**: instance method of [<code>Curve</code>](#Curve)  
**Returns**: <code>Array.&lt;number&gt;</code> - - Rendered curve array.  
**Access**: protected  

| Param | Type | Description |
| --- | --- | --- |
| points | <code>Array.&lt;number&gt;</code> | Array of points. |
| [algo] | <code>string</code> | Override interpolation scheme, e.g. 'linear'. |

