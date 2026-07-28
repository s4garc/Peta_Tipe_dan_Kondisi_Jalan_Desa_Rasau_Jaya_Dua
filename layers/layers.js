ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([315592.995498, 9966330.239278, 327001.305607, 9973446.002160]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BatasDesa_1 = new ol.format.GeoJSON();
var features_BatasDesa_1 = format_BatasDesa_1.readFeatures(json_BatasDesa_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_BatasDesa_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasDesa_1.addFeatures(features_BatasDesa_1);
var lyr_BatasDesa_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasDesa_1, 
                style: style_BatasDesa_1,
                popuplayertitle: 'Batas Desa',
                interactive: false,
                title: '<img src="styles/legend/BatasDesa_1.png" /> Batas Desa'
            });
var format_KondisiJalan_2 = new ol.format.GeoJSON();
var features_KondisiJalan_2 = format_KondisiJalan_2.readFeatures(json_KondisiJalan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_KondisiJalan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KondisiJalan_2.addFeatures(features_KondisiJalan_2);
var lyr_KondisiJalan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KondisiJalan_2, 
                style: style_KondisiJalan_2,
                popuplayertitle: 'Kondisi Jalan',
                interactive: true,
    title: 'Kondisi Jalan<br />\
    <img src="styles/legend/KondisiJalan_2_0.png" /> Aspal A-B<br />\
    <img src="styles/legend/KondisiJalan_2_1.png" /> Aspal B-C<br />\
    <img src="styles/legend/KondisiJalan_2_2.png" /> Aspal C-D<br />\
    <img src="styles/legend/KondisiJalan_2_3.png" /> Beton A-B<br />\
    <img src="styles/legend/KondisiJalan_2_4.png" /> Beton B-C<br />\
    <img src="styles/legend/KondisiJalan_2_5.png" /> Beton C-D<br />\
    <img src="styles/legend/KondisiJalan_2_6.png" /> Dalam Perbaikan<br />\
    <img src="styles/legend/KondisiJalan_2_7.png" /> Jalan Tanah / Jalan Kebun<br />\
    <img src="styles/legend/KondisiJalan_2_8.png" /> Jalan Tanah Berbatu<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_BatasDesa_1.setVisible(true);lyr_KondisiJalan_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_BatasDesa_1,lyr_KondisiJalan_2];
lyr_BatasDesa_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'Batas_Dusu': 'Batas_Dusu', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_KondisiJalan_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Kode_Jalan': 'Kode_Jalan', 'Kode_Fix': 'Kode_Fix', 'Panjang Ruas Jalan (m)': 'Panjang Ruas Jalan (m)', });
lyr_BatasDesa_1.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'Batas_Dusu': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_KondisiJalan_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Kode_Jalan': 'TextEdit', 'Kode_Fix': 'Range', 'Panjang Ruas Jalan (m)': 'TextEdit', });
lyr_BatasDesa_1.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'Batas_Dusu': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_KondisiJalan_2.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Kode_Jalan': 'hidden field', 'Kode_Fix': 'hidden field', 'Panjang Ruas Jalan (m)': 'inline label - visible with data', });
lyr_KondisiJalan_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});