
		uniform sampler2D spineTexture;
		uniform float pathOffset;
		uniform float pathSegment;
		uniform float spineOffset;
		uniform float spineLength;
		uniform int flow;

		float textureLayers = ${f*e}.;
		float textureStacks = ${f/4}.;

		${o.vertexShader}
		