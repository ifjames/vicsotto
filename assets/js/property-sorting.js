/**
 * Sort properties based on a predefined priority order
 * Priority: Duplex, Corner Unit, Rowhouse Economic, Triplex, Others
 */
function sortPropertiesByPriority(properties) {
    // Define property types and their priority (lower number = higher priority)
    const priorityMap = {
        'duplex': 1,  // All Duplex units
        'triplex': 2,  // All Triplex units
        'rowhouse': 3,  // Other Rowhouse units
        'other': 4  // Everything else
    };

    // Helper function to determine the priority of a property
    function getPropertyPriority(property) {
        const id = property.id.toLowerCase();

        if (id.includes('duplex')) {
            return priorityMap['duplex'];} 
        else if (id.includes('triplex')) {
            return priorityMap['triplex'];} 
        else if (id.includes('rowhouse')) {
            return priorityMap['rowhouse'];} 
        else {
            return priorityMap['other'];}
    }

    // Sort properties based on priority
    return [...properties].sort((a, b) => {
        const priorityA = getPropertyPriority(a);
        const priorityB = getPropertyPriority(b);
        
        return priorityA - priorityB;
    });
}

// Note: We're no longer overriding displayPropertyCards here
// since our new implementation in property-availability.js
// already handles sorting by calling sortPropertiesByPriority

// Make the function available globally
window.sortPropertiesByPriority = sortPropertiesByPriority;