require([
      "esri/WebScene",
      "esri/views/SceneView",
      "esri/Camera",
      "esri/widgets/Home",
      "esri/widgets/Legend",
      "esri/widgets/LayerList",
      "dojo/domReady!"
    ], function(WebScene, SceneView, Camera, Home, Legend, LayerList) {

      var scene = new WebScene({
        portalItem:{
          id:"8046207c1c214b5587230f5e5f8efc77" 
        }
      });
  
      var camera = new Camera({
        position: [
          -71.060217, // lon
          42.382655, // lat
          2500// elevation in meters
        ],
        tilt:0,
        heading: 0
      });
      
      var camera1 = new Camera({
        position: [
          -71.067, // lon
          42.341, // lat
          1500// elevation in meters
        ],
        tilt:45,
        heading: 0
      });
    
      var camera2 = new Camera({
        position: {
          x: -71.0967, // lon
          y: 42.349, // lat
          z: 375// elevation in meters
        },
        tilt: 35,
        heading: 180
      });

      var camera3 = new Camera({
        position: {
          x: -71.00534, // lon
          y: 42.34184, // lat
          z: 500// elevation in meters
        },
        tilt: 80,
        heading: 270
      });
   
      var view = new SceneView({
        container: "viewDiv",
        map: scene,
        viewingMode:"global",
        camera: camera,
        environment: {
          lighting: {
            date: new Date(),
            directShadowsEnabled: true,
            cameraTrackingEnabled: false
          }
        },
      });
    
      var homeBtn = new Home({
        view: view
      });

      view.ui.add(homeBtn, "top-left");
  
      view.when(function() {
	
        var featureLayer = scene.layers.getItemAt(1);

        var legend = new Legend({
          view: view,
          layerInfos: [{
            layer: featureLayer,
            title: "Major project buildings"
          }]
        });
        
        var layerList = new LayerList({
          view: view
        });
      
        view.ui.add(legend, "bottom-right");
        view.ui.add(layerList, "bottom-right");
      
        [v1, v2, v3].forEach(function(button) {
          button.style.display = 'flex';
          view.ui.add(button, 'top-right');
        });
    
        v1.addEventListener('click', function() {
          view.goTo({
            target:camera1
          });
        }); 
      
        v2.addEventListener('click', function() {
          view.goTo({
            target:camera2
          });
        });
    
        v3.addEventListener('click', function() {
          view.goTo({
            target:camera3
          });
        });     
      });
    });