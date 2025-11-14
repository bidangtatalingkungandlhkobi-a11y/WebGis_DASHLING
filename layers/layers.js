var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Batas_Administrasi_1 = new ol.format.GeoJSON();
var features_Batas_Administrasi_1 = format_Batas_Administrasi_1.readFeatures(json_Batas_Administrasi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Batas_Administrasi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batas_Administrasi_1.addFeatures(features_Batas_Administrasi_1);
var lyr_Batas_Administrasi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batas_Administrasi_1, 
                style: style_Batas_Administrasi_1,
                popuplayertitle: 'Batas_Administrasi',
                interactive: true,
                title: '<img src="styles/legend/Batas_Administrasi_1.png" /> Batas_Administrasi'
            });
var format_Keterangan_2 = new ol.format.GeoJSON();
var features_Keterangan_2 = format_Keterangan_2.readFeatures(json_Keterangan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Keterangan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Keterangan_2.addFeatures(features_Keterangan_2);
var lyr_Keterangan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Keterangan_2, 
                style: style_Keterangan_2,
                popuplayertitle: 'Keterangan',
                interactive: true,
    title: 'Keterangan<br />\
    <img src="styles/legend/Keterangan_2_0.png" /> SPPL<br />\
    <img src="styles/legend/Keterangan_2_1.png" /> UKL-UPL<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_Batas_Administrasi_1.setVisible(true);lyr_Keterangan_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Batas_Administrasi_1,lyr_Keterangan_2];
lyr_Batas_Administrasi_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'PROVINSI': 'PROVINSI', 'KOTA': 'KOTA', 'KECAMATAN': 'KECAMATAN', 'KELURAHAN': 'KELURAHAN', 'SUMBER': 'SUMBER', });
lyr_Keterangan_2.set('fieldAliases', {'NO': 'NO', 'TAHUN': 'TAHUN', 'NAMA_USAHA': 'NAMA_USAHA', 'NAMA_PENAN': 'NAMA_PENAN', 'JENIS_USAH': 'JENIS_USAH', 'ALAMAT__US': 'ALAMAT__US', 'KELURAHAN': 'KELURAHAN', 'KECAMATAN': 'KECAMATAN', 'KET': 'KET', 'A': 'A', 'B': 'B', });
lyr_Batas_Administrasi_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'PROVINSI': 'TextEdit', 'KOTA': 'TextEdit', 'KECAMATAN': 'TextEdit', 'KELURAHAN': 'TextEdit', 'SUMBER': 'TextEdit', });
lyr_Keterangan_2.set('fieldImages', {'NO': 'TextEdit', 'TAHUN': 'TextEdit', 'NAMA_USAHA': 'TextEdit', 'NAMA_PENAN': 'TextEdit', 'JENIS_USAH': 'TextEdit', 'ALAMAT__US': 'TextEdit', 'KELURAHAN': 'TextEdit', 'KECAMATAN': 'TextEdit', 'KET': 'TextEdit', 'A': 'TextEdit', 'B': 'TextEdit', });
lyr_Batas_Administrasi_1.set('fieldLabels', {'OBJECTID': 'no label', 'PROVINSI': 'no label', 'KOTA': 'no label', 'KECAMATAN': 'no label', 'KELURAHAN': 'no label', 'SUMBER': 'no label', });
lyr_Keterangan_2.set('fieldLabels', {'NO': 'no label', 'TAHUN': 'no label', 'NAMA_USAHA': 'no label', 'NAMA_PENAN': 'no label', 'JENIS_USAH': 'no label', 'ALAMAT__US': 'no label', 'KELURAHAN': 'no label', 'KECAMATAN': 'no label', 'KET': 'no label', 'A': 'no label', 'B': 'no label', });
lyr_Keterangan_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});