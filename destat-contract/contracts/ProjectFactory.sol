// SPDX-License-Identifier: SEE LICENSE IN LICENSE
pragma solidity ^0.8.28;

import "./Project.sol";

struct ProjectSchema {
  string title;
  string description;
  uint256 targetNumber;
  Question[] questions;
}

event ProjectCreated(address);

contract ProjectFactory {
  uint256 public min_pool_amount;
  uint256 public min_reward_amount;
  Project[] projects;

  constructor(uint256 _min_pool_amount, uint256 _min_reward_amount) {
    min_pool_amount = _min_pool_amount;
    min_reward_amount = _min_reward_amount;
  }

  function createProject(ProjectSchema calldata _project) external payable {
    require(msg.value>=min_pool_amount, "Insufficient pool amount");
    require(msg.value/_project.targetNumber >= min_reward_amount, "Insufficient reward amount");
    Project project = new Project{value:msg.value}(
      _project.title,
      _project.description,
      _project.targetNumber,
      _project.questions
    );
    projects.push(project);
    emit ProjectCreated(address(project));
  }

  function getProjects() external view returns (Project[] memory) {
    return projects;
  }
}
