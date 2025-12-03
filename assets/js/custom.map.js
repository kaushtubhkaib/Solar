function initMap() {

    // Styled map
    var styledMapType = new google.maps.StyledMapType(
        [
            {
                "featureType": "water",
                "elementType": "geometry.fill",
                "stylers": [
                    { "color": "#65ac4c" }
                ]
            }
        ],
        { name: 'Styled Map' }
    );

    // Map settings - Lucknow coordinates
    var map = new google.maps.Map(document.getElementById('map'), {
        center: { lat: 26.8467, lng: 80.9462 }, // Lucknow
        zoom: 11,
        scrollwheel: false,
        mapTypeControlOptions: {
            mapTypeIds: ['roadmap', 'satellite', 'hybrid', 'terrain', 'styled_map']
        }
    });

    // Marker at Lucknow
    var myLatlng = new google.maps.LatLng(26.8467, 80.9462);
    var marker = new google.maps.Marker({
        position: myLatlng,
        icon: "assets/images/home01/map-icon.png",
        title: "Lucknow"
    });
    marker.setMap(map);

    // Set styled map
    map.mapTypes.set('styled_map', styledMapType);
    map.setMapTypeId('styled_map');
}
