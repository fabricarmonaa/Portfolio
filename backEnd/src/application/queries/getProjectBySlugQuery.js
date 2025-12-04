export const getProjectBySlugQuery = (projectRepository) => async (slug) => projectRepository.getBySlug(slug);
