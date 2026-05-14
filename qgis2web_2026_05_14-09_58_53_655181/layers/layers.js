var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_ROTA_CERTA_1 = new ol.format.GeoJSON();
var features_ROTA_CERTA_1 = format_ROTA_CERTA_1.readFeatures(json_ROTA_CERTA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ROTA_CERTA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ROTA_CERTA_1.addFeatures(features_ROTA_CERTA_1);
var lyr_ROTA_CERTA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ROTA_CERTA_1, 
                style: style_ROTA_CERTA_1,
                popuplayertitle: 'ROTA_CERTA',
                interactive: true,
    title: 'ROTA_CERTA<br />\
    <img src="styles/legend/ROTA_CERTA_1_0.png" /> CLIENTE - ASA<br />\
    <img src="styles/legend/ROTA_CERTA_1_1.png" /> CLIENTE - KATAYAMA<br />\
    <img src="styles/legend/ROTA_CERTA_1_2.png" /> GRANJA - ASA<br />\
    <img src="styles/legend/ROTA_CERTA_1_3.png" /> GRANJA - KATAYAMA<br />\
    <img src="styles/legend/ROTA_CERTA_1_4.png" /> <br />' });
var format_Modificargeomentria_2 = new ol.format.GeoJSON();
var features_Modificargeomentria_2 = format_Modificargeomentria_2.readFeatures(json_Modificargeomentria_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Modificargeomentria_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Modificargeomentria_2.addFeatures(features_Modificargeomentria_2);
var lyr_Modificargeomentria_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Modificargeomentria_2, 
                style: style_Modificargeomentria_2,
                popuplayertitle: 'Modificar geomentria',
                interactive: true,
    title: 'Modificar geomentria<br />\
    <img src="styles/legend/Modificargeomentria_2_0.png" /> CLIENTE - ASA<br />\
    <img src="styles/legend/Modificargeomentria_2_1.png" /> CLIENTE - KATAYAMA<br />\
    <img src="styles/legend/Modificargeomentria_2_2.png" /> GRANJA - ASA<br />\
    <img src="styles/legend/Modificargeomentria_2_3.png" /> GRANJA - KATAYAMA<br />\
    <img src="styles/legend/Modificargeomentria_2_4.png" /> <br />' });

lyr_GoogleRoad_0.setVisible(true);lyr_ROTA_CERTA_1.setVisible(true);lyr_Modificargeomentria_2.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_ROTA_CERTA_1,lyr_Modificargeomentria_2];
lyr_ROTA_CERTA_1.set('fieldAliases', {'GRANJA': 'GRANJA', 'GRANJA - ENDEREÇO': 'GRANJA - ENDEREÇO', 'FORNECEDOR': 'FORNECEDOR', 'FORNECEDOR - ENDEREÇO': 'FORNECEDOR - ENDEREÇO', 'Lat F': 'Lat F', 'Long F': 'Long F', 'Lat O': 'Lat O', 'Long O': 'Long O', 'field_9': 'field_9', });
lyr_Modificargeomentria_2.set('fieldAliases', {'fid': 'fid', 'GRANJA': 'GRANJA', 'GRANJA - ENDEREÇO': 'GRANJA - ENDEREÇO', 'FORNECEDOR': 'FORNECEDOR', 'FORNECEDOR - ENDEREÇO': 'FORNECEDOR - ENDEREÇO', 'Lat F': 'Lat F', 'Long F': 'Long F', 'Lat O': 'Lat O', 'Long O': 'Long O', 'field_9': 'field_9', });
lyr_ROTA_CERTA_1.set('fieldImages', {'GRANJA': 'TextEdit', 'GRANJA - ENDEREÇO': 'TextEdit', 'FORNECEDOR': 'TextEdit', 'FORNECEDOR - ENDEREÇO': 'TextEdit', 'Lat F': 'TextEdit', 'Long F': 'TextEdit', 'Lat O': 'TextEdit', 'Long O': 'TextEdit', 'field_9': 'TextEdit', });
lyr_Modificargeomentria_2.set('fieldImages', {'fid': '', 'GRANJA': 'TextEdit', 'GRANJA - ENDEREÇO': 'TextEdit', 'FORNECEDOR': 'TextEdit', 'FORNECEDOR - ENDEREÇO': 'TextEdit', 'Lat F': 'TextEdit', 'Long F': 'TextEdit', 'Lat O': 'TextEdit', 'Long O': 'TextEdit', 'field_9': 'TextEdit', });
lyr_ROTA_CERTA_1.set('fieldLabels', {'GRANJA': 'no label', 'GRANJA - ENDEREÇO': 'no label', 'FORNECEDOR': 'no label', 'FORNECEDOR - ENDEREÇO': 'no label', 'Lat F': 'no label', 'Long F': 'no label', 'Lat O': 'no label', 'Long O': 'no label', 'field_9': 'no label', });
lyr_Modificargeomentria_2.set('fieldLabels', {'fid': 'no label', 'GRANJA': 'no label', 'GRANJA - ENDEREÇO': 'no label', 'FORNECEDOR': 'no label', 'FORNECEDOR - ENDEREÇO': 'no label', 'Lat F': 'no label', 'Long F': 'no label', 'Lat O': 'no label', 'Long O': 'no label', 'field_9': 'no label', });
lyr_Modificargeomentria_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});