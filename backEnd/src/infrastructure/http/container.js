import pool from '../persistence/mysql/mysqlPool.js';
import { MysqlSkillRepository } from '../persistence/mysql/MysqlSkillRepository.js';
import { MysqlProjectRepository } from '../persistence/mysql/MysqlProjectRepository.js';
import { MysqlContactMessageRepository } from '../persistence/mysql/MysqlContactMessageRepository.js';
import { getSkillsQuery } from '../../application/queries/getSkillsQuery.js';
import { getProjectsQuery } from '../../application/queries/getProjectsQuery.js';
import { getProjectBySlugQuery } from '../../application/queries/getProjectBySlugQuery.js';
import { getHealthQuery } from '../../application/queries/getHealthQuery.js';
import { createContactMessageCommand } from '../../application/commands/createContactMessageCommand.js';

const skillRepository = new MysqlSkillRepository(pool);
const projectRepository = new MysqlProjectRepository(pool);
const contactRepository = new MysqlContactMessageRepository(pool);

export const container = {
  queries: {
    health: getHealthQuery(),
    skills: getSkillsQuery(skillRepository),
    projects: getProjectsQuery(projectRepository),
    projectBySlug: getProjectBySlugQuery(projectRepository)
  },
  commands: {
    createContact: createContactMessageCommand(contactRepository)
  }
};
