var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_Cortado_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Cortado<br />\
    <img src="styles/legend/Cortado_1_0.png" /> <= 2856.2000<br />\
    <img src="styles/legend/Cortado_1_1.png" /> 2856.2000 - 3427.4000<br />\
    <img src="styles/legend/Cortado_1_2.png" /> 3427.4000 - 3998.6000<br />\
    <img src="styles/legend/Cortado_1_3.png" /> 3998.6000 - 4569.8000<br />\
    <img src="styles/legend/Cortado_1_4.png" /> > 4569.8000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Cortado_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8115908.371649, -1616048.110721, -8053666.231694, -1542958.490558]
        })
    });
var lyr_pendiente_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'pendiente<br />\
    <img src="styles/legend/pendiente_2_0.png" /> 0.3337<br />\
    <img src="styles/legend/pendiente_2_1.png" /> 22.5960<br />\
    <img src="styles/legend/pendiente_2_2.png" /> 44.8583<br />\
    <img src="styles/legend/pendiente_2_3.png" /> 67.1206<br />\
    <img src="styles/legend/pendiente_2_4.png" /> 89.3829<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/pendiente_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8115908.371649, -1616048.110721, -8053666.231694, -1542958.490558]
        })
    });
var format_distrito_3 = new ol.format.GeoJSON();
var features_distrito_3 = format_distrito_3.readFeatures(json_distrito_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_distrito_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_distrito_3.addFeatures(features_distrito_3);
var lyr_distrito_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_distrito_3, 
                style: style_distrito_3,
                popuplayertitle: 'distrito',
                interactive: true,
    title: 'distrito<br />\
    <img src="styles/legend/distrito_3_0.png" /> CHUQUIBAMBILLA<br />\
    <img src="styles/legend/distrito_3_1.png" /> CURASCO<br />\
    <img src="styles/legend/distrito_3_2.png" /> CURPAHUASI<br />\
    <img src="styles/legend/distrito_3_3.png" /> GAMARRA<br />\
    <img src="styles/legend/distrito_3_4.png" /> HUAYLLATI<br />\
    <img src="styles/legend/distrito_3_5.png" /> MAMARA<br />\
    <img src="styles/legend/distrito_3_6.png" /> MICAELA BASTIDAS<br />\
    <img src="styles/legend/distrito_3_7.png" /> PATAYPAMPA<br />\
    <img src="styles/legend/distrito_3_8.png" /> PROGRESO<br />\
    <img src="styles/legend/distrito_3_9.png" /> SAN ANTONIO<br />\
    <img src="styles/legend/distrito_3_10.png" /> SANTA ROSA<br />\
    <img src="styles/legend/distrito_3_11.png" /> TURPAY<br />\
    <img src="styles/legend/distrito_3_12.png" /> VILCABAMBA<br />\
    <img src="styles/legend/distrito_3_13.png" /> VIRUNDO<br />\
    <img src="styles/legend/distrito_3_14.png" /> <br />' });
var format_listado_iiee_grau_4 = new ol.format.GeoJSON();
var features_listado_iiee_grau_4 = format_listado_iiee_grau_4.readFeatures(json_listado_iiee_grau_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_listado_iiee_grau_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_listado_iiee_grau_4.addFeatures(features_listado_iiee_grau_4);
var lyr_listado_iiee_grau_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_listado_iiee_grau_4, 
                style: style_listado_iiee_grau_4,
                popuplayertitle: 'listado_iiee_grau',
                interactive: true,
    title: 'listado_iiee_grau<br />\
    <img src="styles/legend/listado_iiee_grau_4_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/listado_iiee_grau_4_1.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/listado_iiee_grau_4_2.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/listado_iiee_grau_4_3.png" /> Escuela Superior Pedagógica<br />\
    <img src="styles/legend/listado_iiee_grau_4_4.png" /> Inicial - Cuna Jardín<br />\
    <img src="styles/legend/listado_iiee_grau_4_5.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/listado_iiee_grau_4_6.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/listado_iiee_grau_4_7.png" /> Instancia de Apoyo<br />\
    <img src="styles/legend/listado_iiee_grau_4_8.png" /> Primaria<br />\
    <img src="styles/legend/listado_iiee_grau_4_9.png" /> Secundaria<br />\
    <img src="styles/legend/listado_iiee_grau_4_10.png" /> Superior Tecnológica<br />\
    <img src="styles/legend/listado_iiee_grau_4_11.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Cortado_1.setVisible(true);lyr_pendiente_2.setVisible(true);lyr_distrito_3.setVisible(true);lyr_listado_iiee_grau_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Cortado_1,lyr_pendiente_2,lyr_distrito_3,lyr_listado_iiee_grau_4];
lyr_distrito_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'IDDIST': 'IDDIST', 'IDDPTO': 'IDDPTO', 'IDPROV': 'IDPROV', 'NOMBDIST': 'NOMBDIST', 'NOMBPROV': 'NOMBPROV', 'NOMBDEP': 'NOMBDEP', 'DCTO': 'DCTO', 'LEY': 'LEY', 'FECHA': 'FECHA', 'NOM_CAP': 'NOM_CAP', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LE_1': 'SHAPE_LE_1', 'SHAPE_AR_1': 'SHAPE_AR_1', 'AREA_MINAM': 'AREA_MINAM', });
lyr_listado_iiee_grau_4.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_distrito_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'Range', 'IDDIST': 'TextEdit', 'IDDPTO': 'TextEdit', 'IDPROV': 'TextEdit', 'NOMBDIST': 'TextEdit', 'NOMBPROV': 'TextEdit', 'NOMBDEP': 'TextEdit', 'DCTO': 'TextEdit', 'LEY': 'TextEdit', 'FECHA': 'TextEdit', 'NOM_CAP': 'TextEdit', 'SHAPE_LENG': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LE_1': 'TextEdit', 'SHAPE_AR_1': 'TextEdit', 'AREA_MINAM': 'TextEdit', });
lyr_listado_iiee_grau_4.set('fieldImages', {'fid': 'TextEdit', 'Código Modular': 'TextEdit', 'Anexo': 'TextEdit', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'TextEdit', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'TextEdit', 'DRE / UGEL': 'TextEdit', 'Centro Poblado': 'TextEdit', 'Código Centro Poblado': 'TextEdit', 'Código Local': 'TextEdit', 'Dirección': 'TextEdit', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'TextEdit', 'Altitud': 'TextEdit', 'Fuente de coordenadas': 'TextEdit', });
lyr_distrito_3.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'IDDIST': 'no label', 'IDDPTO': 'no label', 'IDPROV': 'no label', 'NOMBDIST': 'no label', 'NOMBPROV': 'no label', 'NOMBDEP': 'no label', 'DCTO': 'no label', 'LEY': 'no label', 'FECHA': 'no label', 'NOM_CAP': 'no label', 'SHAPE_LENG': 'no label', 'SHAPE_AREA': 'no label', 'SHAPE_LE_1': 'no label', 'SHAPE_AR_1': 'no label', 'AREA_MINAM': 'no label', });
lyr_listado_iiee_grau_4.set('fieldLabels', {'fid': 'no label', 'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_listado_iiee_grau_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});